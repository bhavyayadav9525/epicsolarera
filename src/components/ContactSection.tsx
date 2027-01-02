import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Paperclip,
  Upload,
  X,
} from 'lucide-react';
import { CustomSelect } from './CustomSelect';

const JOTFORM_ID = '270012182187046';
const JOTFORM_ACTION = `https://submit.jotform.com/submit/${JOTFORM_ID}`;
const JOTFORM_UPLOAD_URL = 'https://upload.jotform.com/upload';
const JOTFORM_BUILD_DATE = '1798882639246';
const MAX_FILE_BYTES = 10240 * 1024; // 10 MB per file (matches data-file-maxsize="10240")
const ACCEPTED_EXTENSIONS =
  '.pdf,.doc,.docx,.xls,.csv,.txt,.rtf,.html,.zip,.mp3,.wma,.mpg,.flv,.avi,.jpg,.jpeg,.png,.gif';

const JOTFORM_PROJECT_TYPES = [
  'Residential solar',
  'Commercial solar',
  'Utility-scale solar',
  'Energy storage',
  'Solar + energy storage',
  'Other',
] as const;

const JOTFORM_SERVICE_OPTIONS = [
  'Electrical engineering',
  'Structural engineering',
  'Permit plan set',
  'Plan review or revisions',
  'Interconnection support',
  'Other',
] as const;

function mapServiceToJotformOption(raw: string): string {
  if (!raw) return '';
  if ((JOTFORM_SERVICE_OPTIONS as readonly string[]).includes(raw)) return raw;
  const s = raw.toLowerCase();
  if (s.includes('revision') || s.includes('correction') || s.includes('ahj')) {
    return 'Plan review or revisions';
  }
  if (s.includes('interconnection') || s.includes('nem') || s.includes('solarapp') || s.includes('sgip')) {
    return 'Interconnection support';
  }
  if (s.includes('stamp') || s.includes('ballast') || s.includes('ground mount')) {
    return 'Structural engineering';
  }
  if (s.includes('load calc') || s.includes('mpu') || s.includes('bess') || s.includes('microgrid')) {
    return 'Electrical engineering';
  }
  if (s.includes('permit') || s.includes('planset') || s.includes('as built') || s.includes('fire')) {
    return 'Permit plan set';
  }
  return 'Other';
}

function formatPhoneMask(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isEmailValid(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  requiredService?: string;
  projectDetails?: string;
  files?: string;
}

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submitPendingRef = useRef(false);
  const submitTimerRef = useRef<number | null>(null);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState('');
  const [requiredService, setRequiredService] = useState(() =>
    mapServiceToJotformOption(selectedService)
  );
  const [projectDetails, setProjectDetails] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync incoming service selection from Service Catalogue / detail pages / Footer
  useEffect(() => {
    if (!selectedService) return;
    const mapped = mapServiceToJotformOption(selectedService);
    if (mapped) {
      setRequiredService(mapped);
      setErrors((prev) => (prev.requiredService ? { ...prev, requiredService: undefined } : prev));
    }
  }, [selectedService]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
    };
  }, []);

  // Track populated fields for the live Jotform progress bar (9 fields total)
  const populatedCount = useMemo(() => {
    let count = 0;
    if (firstName.trim() || lastName.trim()) count += 1;
    if (company.trim()) count += 1;
    if (email.trim()) count += 1;
    if (phone.trim()) count += 1;
    if (location.trim()) count += 1;
    if (projectType) count += 1;
    if (requiredService) count += 1;
    if (projectDetails.trim()) count += 1;
    if (selectedFiles.length > 0) count += 1;
    return count;
  }, [
    firstName,
    lastName,
    company,
    email,
    phone,
    location,
    projectType,
    requiredService,
    projectDetails,
    selectedFiles,
  ]);
  const totalFields = 9;
  const progressPercent = Math.round((populatedCount / totalFields) * 100);

  const syncInputFiles = (files: File[]) => {
    if (!fileInputRef.current || typeof DataTransfer === 'undefined') return;
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    fileInputRef.current.files = dt.files;
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const incoming = e.target.files ? Array.from(e.target.files) : [];
    if (incoming.length === 0) return;

    const oversized = incoming.find((f) => f.size > MAX_FILE_BYTES);
    if (oversized) {
      setErrors((prev) => ({
        ...prev,
        files: `"${oversized.name}" exceeds the 10 MB maximum file size.`,
      }));
      syncInputFiles(selectedFiles);
      return;
    }

    const existingKeys = new Set(selectedFiles.map((f) => `${f.name}-${f.size}`));
    const merged = [
      ...selectedFiles,
      ...incoming.filter((f) => !existingKeys.has(`${f.name}-${f.size}`)),
    ];
    setSelectedFiles(merged);
    syncInputFiles(merged);
    setErrors((prev) => ({ ...prev, files: undefined }));
  };

  const removeFile = (targetName: string, targetSize: number) => {
    const next = selectedFiles.filter((f) => !(f.name === targetName && f.size === targetSize));
    setSelectedFiles(next);
    syncInputFiles(next);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!firstName.trim()) next.firstName = 'This field is required.';
    if (!lastName.trim()) next.lastName = 'This field is required.';
    if (!email.trim() || !isEmailValid(email)) {
      next.email = 'Enter a valid e-mail address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length !== 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!projectType) next.projectType = 'This field is required.';
    if (!requiredService) next.requiredService = 'This field is required.';
    if (!projectDetails.trim()) next.projectDetails = 'This field is required.';
    return next;
  };

  const finishSubmission = () => {
    if (!submitPendingRef.current) return;
    submitPendingRef.current = false;
    if (submitTimerRef.current) {
      window.clearTimeout(submitTimerRef.current);
      submitTimerRef.current = null;
    }
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      return;
    }

    // Allow native multipart POST straight to Jotform via hidden iframe target
    submitPendingRef.current = true;
    setIsSubmitting(true);

    if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
    submitTimerRef.current = window.setTimeout(() => {
      finishSubmission();
    }, 3500);
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setLocation('');
    setProjectType('');
    setRequiredService('');
    onServiceChange('');
    setProjectDetails('');
    setSelectedFiles([]);
    syncInputFiles([]);
    setErrors({});
    setIsSubmitted(false);
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="bg-surface-dark py-section-sm text-on-surface-dark lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="grid grid-cols-1 items-start gap-gutter-xl sm:gap-gutter-2xl lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <span className="font-label text-label-sm uppercase text-accent">
              Project Submission
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface-dark">
              Ready to move your next solar project forward?
            </h2>
            <p className="max-w-prose font-body text-body-md text-pretty text-text-secondary-dark sm:text-body-lg">
              Share your project scope, location, and reference drawings. We will review
              jurisdictional availability and confirm the engineering deliverables required.
            </p>

            <div className="flex flex-col items-stretch gap-3 pt-gutter-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-gutter-md">
              <button
                type="button"
                onClick={() => firstNameRef.current?.focus()}
                className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-on-accent transition-colors duration-state-change ease-state-change hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark active:scale-95"
              >
                <span className="font-label text-label-lg">Discuss a Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#footer-contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-dark bg-transparent px-6 py-3.5 text-on-surface-dark transition-colors duration-state-change ease-state-change hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark active:scale-95"
              >
                <span className="font-label text-label-lg">Contact Details</span>
              </a>
            </div>
          </div>

          {/* Right Column: Jotform Submission Form (formID 270012182187046) */}
          <div className="rounded-xl border border-outline-dark bg-surface-dark-elevated p-5 sm:p-gutter-xl lg:col-span-7">
            {/* Hidden iframe keeps SPA intact while submitting directly to Jotform */}
            <iframe
              name="jotform-submit-target"
              title="Form submission target"
              onLoad={() => {
                if (submitPendingRef.current) finishSubmission();
              }}
              className="hidden"
            />

            {isSubmitted ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-headline-sm font-bold text-on-surface-dark">
                  Thank you — your project inquiry was submitted.
                </h3>
                <p className="max-w-md font-body text-body-md text-text-secondary-dark">
                  We received your details and will review jurisdictional availability and confirm
                  required deliverables shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-outline-dark px-6 py-2.5 font-label text-label-lg text-on-surface-dark transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>Submit Another Inquiry</span>
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                action={JOTFORM_ACTION}
                method="post"
                encType="multipart/form-data"
                target="jotform-submit-target"
                name={`form_${JOTFORM_ID}`}
                id={JOTFORM_ID}
                acceptCharset="utf-8"
                autoComplete="on"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {/* Exact hidden fields from uploaded Jotform source */}
                <input type="hidden" name="formID" value={JOTFORM_ID} />
                <input type="hidden" id="JWTContainer" value="" />
                <input type="hidden" id="cardinalOrderNumber" value="" />
                <input
                  type="hidden"
                  name="jsExecutionTracker"
                  value={`build-date-${JOTFORM_BUILD_DATE}`}
                />
                <input type="hidden" name="submitSource" value="unknown" />
                <input type="hidden" name="submitDate" value={String(Date.now())} />
                <input type="hidden" name="buildDate" value={JOTFORM_BUILD_DATE} />
                <input type="hidden" name="uploadServerUrl" value={JOTFORM_UPLOAD_URL} />
                <input type="hidden" name="eventObserver" value="1" />
                <input
                  type="hidden"
                  name="simple_spc"
                  value={`${JOTFORM_ID}-${JOTFORM_ID}`}
                />
                {/* Hidden mirror inputs for styled CustomSelect dropdowns */}
                <input type="hidden" name="q7_q7_dropdown5" value={projectType} />
                <input type="hidden" name="q8_q8_dropdown6" value={requiredService} />
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Should be Empty: <input type="text" name="website" defaultValue="" tabIndex={-1} />
                  </label>
                </div>

                {/* Live Progress Bar (matches uploaded Jotform header bar) */}
                <div className="flex flex-col gap-2 border-b border-outline-dark pb-4">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-dark">
                    <div
                      className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-body text-body-sm text-text-secondary-dark">
                    <span>
                      <span className="font-label tabular-nums text-accent">
                        {progressPercent}%
                      </span>{' '}
                      completed ·{' '}
                      <span className="tabular-nums text-on-surface-dark">
                        {populatedCount} / {totalFields}
                      </span>{' '}
                      fields populated.
                    </span>
                    {populatedCount === totalFields && (
                      <span className="font-label text-label-sm text-accent">
                        Please submit your completed form.
                      </span>
                    )}
                  </div>
                </div>

                {/* Full Name (First + Last) */}
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-1 font-label text-label-lg text-on-surface-dark">
                    Full Name *
                  </legend>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="flex flex-col gap-1.5">
                      <input
                        ref={firstNameRef}
                        id="first_2"
                        name="q2_q2_fullname0[first]"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          if (errors.firstName) {
                            setErrors((p) => ({ ...p, firstName: undefined }));
                          }
                        }}
                        placeholder="First Name"
                        aria-invalid={errors.firstName ? 'true' : undefined}
                        className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                          errors.firstName ? 'border-error-dark' : 'border-outline-dark'
                        }`}
                      />
                      <span className="font-body text-xs text-text-secondary-dark">
                        First Name
                      </span>
                      {errors.firstName && (
                        <span role="alert" className="font-body text-body-sm text-error-dark">
                          {errors.firstName}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-1.5">
                      <input
                        id="last_2"
                        name="q2_q2_fullname0[last]"
                        type="text"
                        required
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          if (errors.lastName) {
                            setErrors((p) => ({ ...p, lastName: undefined }));
                          }
                        }}
                        placeholder="Last Name"
                        aria-invalid={errors.lastName ? 'true' : undefined}
                        className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                          errors.lastName ? 'border-error-dark' : 'border-outline-dark'
                        }`}
                      />
                      <span className="font-body text-xs text-text-secondary-dark">
                        Last Name
                      </span>
                      {errors.lastName && (
                        <span role="alert" className="font-body text-body-sm text-error-dark">
                          {errors.lastName}
                        </span>
                      )}
                    </label>
                  </div>
                </fieldset>

                {/* Business / Company + Email */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Business / Company Name
                    </span>
                    <input
                      id="input_3"
                      name="q3_q3_textbox1"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full rounded-md border border-outline-dark bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="mb-0.5 font-label text-label-lg text-on-surface-dark">
                      Email Address *
                    </span>
                    <input
                      id="input_4"
                      name="q4_q4_email2"
                      type="email"
                      required
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="example@example.com"
                      aria-invalid={errors.email ? 'true' : undefined}
                      className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                        errors.email ? 'border-error-dark' : 'border-outline-dark'
                      }`}
                    />
                    <span className="font-body text-xs text-text-secondary-dark">
                      example@example.com
                    </span>
                    {errors.email && (
                      <span role="alert" className="font-body text-body-sm text-error-dark">
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>

                {/* Phone + Project Location */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="mb-0.5 font-label text-label-lg text-on-surface-dark">
                      Phone Number
                    </span>
                    <input
                      id="input_5_full"
                      name="q5_q5_phone3[full]"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatPhoneMask(e.target.value));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="(000) 000-0000"
                      aria-invalid={errors.phone ? 'true' : undefined}
                      className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                        errors.phone ? 'border-error-dark' : 'border-outline-dark'
                      }`}
                    />
                    <span className="font-body text-xs text-text-secondary-dark">
                      Please enter a valid phone number.
                    </span>
                    {errors.phone && (
                      <span role="alert" className="font-body text-body-sm text-error-dark">
                        {errors.phone}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Project Location
                    </span>
                    <input
                      id="input_6"
                      name="q6_q6_textbox4"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City, State or utility / AHJ name"
                      className="w-full rounded-md border border-outline-dark bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </label>
                </div>

                {/* Project Type + Required Service */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <CustomSelect
                    id="input_7"
                    label="Project Type *"
                    placeholder="Please Select"
                    options={JOTFORM_PROJECT_TYPES}
                    value={projectType}
                    onChange={(val) => {
                      setProjectType(val);
                      if (errors.projectType) {
                        setErrors((p) => ({ ...p, projectType: undefined }));
                      }
                    }}
                    error={errors.projectType}
                  />

                  <CustomSelect
                    id="input_8"
                    label="Required Service *"
                    placeholder="Please Select"
                    options={JOTFORM_SERVICE_OPTIONS}
                    value={requiredService}
                    onChange={(val) => {
                      setRequiredService(val);
                      onServiceChange(val);
                      if (errors.requiredService) {
                        setErrors((p) => ({ ...p, requiredService: undefined }));
                      }
                    }}
                    error={errors.requiredService}
                  />
                </div>

                {/* Project Details */}
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-on-surface-dark">
                    Project Details *
                  </span>
                  <textarea
                    id="input_9"
                    name="q9_q9_textarea7"
                    rows={5}
                    required
                    value={projectDetails}
                    onChange={(e) => {
                      setProjectDetails(e.target.value);
                      if (errors.projectDetails) {
                        setErrors((p) => ({ ...p, projectDetails: undefined }));
                      }
                    }}
                    placeholder="Share system size (kW/MW), module & inverter specs, roof or mounting type, and target schedule."
                    aria-invalid={errors.projectDetails ? 'true' : undefined}
                    className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                      errors.projectDetails ? 'border-error-dark' : 'border-outline-dark'
                    }`}
                  />
                  {errors.projectDetails && (
                    <span role="alert" className="font-body text-body-sm text-error-dark">
                      {errors.projectDetails}
                    </span>
                  )}
                </label>

                {/* Reference Drawings or Site Files */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-on-surface-dark">
                    Reference Drawings or Site Files
                  </span>
                  <input
                    ref={fileInputRef}
                    id="input_10"
                    name="q10_q10_fileupload8[]"
                    type="file"
                    multiple
                    accept={ACCEPTED_EXTENSIONS}
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-outline-dark bg-surface-dark/60 px-4 py-5 text-center transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Upload className="h-5 w-5 text-accent" aria-hidden="true" />
                    <span className="font-label text-label-sm text-on-surface-dark">
                      Upload a File
                    </span>
                    <span className="font-body text-xs text-text-secondary-dark">
                      Choose files (PDF, DOC, XLS, ZIP, JPG, PNG — max 10 MB each)
                    </span>
                  </button>

                  {errors.files && (
                    <span role="alert" className="font-body text-body-sm text-error-dark">
                      {errors.files}
                    </span>
                  )}

                  {selectedFiles.length > 0 && (
                    <ul className="mt-1 space-y-1.5">
                      {selectedFiles.map((file) => (
                        <li
                          key={`${file.name}-${file.size}`}
                          className="flex items-center justify-between gap-2 rounded-md border border-outline-dark bg-surface-dark px-3 py-2 font-body text-body-sm text-on-surface-dark"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Paperclip className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                            <span className="truncate">{file.name}</span>
                            <span className="shrink-0 text-text-secondary-dark">
                              ({formatBytes(file.size)})
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(file.name, file.size)}
                            aria-label={`Remove ${file.name}`}
                            className="cursor-pointer text-text-secondary-dark hover:text-error-dark"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    id="input_11"
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-on-accent transition-colors duration-state-change ease-state-change hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span className="font-label text-label-lg">Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span className="font-label text-label-lg">Submit Project Inquiry</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
