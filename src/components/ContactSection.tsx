import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  History,
  Mail,
  Paperclip,
  Trash2,
  X,
} from 'lucide-react';
import { CONTACT_INFO, PROJECT_TYPES, SERVICE_OPTIONS } from '../data/siteData';
import { CustomSelect } from './CustomSelect';

export interface AttachedFileMeta {
  name: string;
  sizeLabel: string;
}

export interface SavedInquiry {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  requiredServices: string;
  projectDetails: string;
  attachedFiles: AttachedFileMeta[];
}

const STORAGE_KEY = 'epic_solar_era_inquiries_v2';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (value: string) => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  requiredServices?: string;
  projectDetails?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatReferenceId(): string {
  const year = new Date().getFullYear();
  const code = Math.floor(1000 + Math.random() * 9000);
  return `ESE-${year}-${code}`;
}

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [projectType, setProjectType] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFileMeta[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});

  const [latestReceipt, setLatestReceipt] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    typeof window === 'undefined' ? [] : loadSavedInquiries()
  );
  const [showHistory, setShowHistory] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedInquiries]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const metas: AttachedFileMeta[] = Array.from(files).map((f) => ({
      name: f.name,
      sizeLabel: formatBytes(f.size),
    }));
    setAttachedFiles((prev) => {
      const existingNames = new Set(prev.map((item) => item.name));
      return [...prev, ...metas.filter((m) => !existingNames.has(m.name))];
    });
    e.target.value = '';
  };

  const removeFile = (name: string) => {
    setAttachedFiles((prev) => prev.filter((item) => item.name !== name));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (!selectedService) {
      next.requiredServices = 'Please select the required service.';
    }
    if (projectDetails.trim().length < 6) {
      next.projectDetails = 'Please provide brief project details.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: SavedInquiry = {
      referenceId: formatReferenceId(),
      submittedAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      fullName: fullName.trim(),
      company: company.trim(),
      email: email.trim(),
      phone: phone.trim(),
      location: location.trim(),
      projectType,
      requiredServices: selectedService,
      projectDetails: projectDetails.trim(),
      attachedFiles,
    };

    setSavedInquiries((prev) => [record, ...prev]);
    setLatestReceipt(record);
    setFullName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setLocation('');
    setProjectType('');
    setProjectDetails('');
    setAttachedFiles([]);
    onServiceChange('');
    setErrors({});
  };

  const buildBriefText = (item: SavedInquiry) =>
    [
      `Epic Solar Era — Project Submission (${item.referenceId})`,
      `Date: ${item.submittedAt}`,
      `Name: ${item.fullName}`,
      item.company ? `Company: ${item.company}` : null,
      `Email: ${item.email}`,
      item.phone ? `Phone: ${item.phone}` : null,
      item.location ? `Location / AHJ: ${item.location}` : null,
      `Project Type: ${item.projectType}`,
      `Required Service: ${item.requiredServices}`,
      item.attachedFiles.length > 0
        ? `Reference Files (attach when emailing): ${item.attachedFiles
            .map((f) => `${f.name} (${f.sizeLabel})`)
            .join(', ')}`
        : null,
      '',
      `Project Details:`,
      item.projectDetails,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

  const handleCopyBrief = async (item: SavedInquiry) => {
    try {
      await navigator.clipboard.writeText(buildBriefText(item));
      setCopiedId(item.referenceId);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  const handleDownloadJson = (item: SavedInquiry) => {
    const blob = new Blob([JSON.stringify(item, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.referenceId.toLowerCase()}-solar-brief.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const buildMailtoHref = (item: SavedInquiry) => {
    const subject = encodeURIComponent(
      `Solar Engineering Brief [${item.referenceId}] — ${item.requiredServices}`
    );
    const body = encodeURIComponent(buildBriefText(item));
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleDeleteSaved = (refId: string) => {
    setSavedInquiries((prev) => prev.filter((item) => item.referenceId !== refId));
    if (latestReceipt?.referenceId === refId) {
      setLatestReceipt(null);
    }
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
                onClick={() => nameInputRef.current?.focus()}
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

            {savedInquiries.length > 0 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowHistory((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2 font-label text-label-sm text-text-secondary-dark transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <History className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {showHistory
                      ? 'Hide saved briefs'
                      : `View saved briefs (${savedInquiries.length})`}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Project Submission Form */}
          <div className="rounded-xl border border-outline-dark bg-surface-dark-elevated p-5 sm:p-gutter-xl lg:col-span-7">
            {showHistory ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-outline-dark pb-3">
                  <h3 className="font-headline text-title-lg text-on-surface-dark">
                    Saved Project Briefs
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowHistory(false)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-outline-dark px-3 py-1.5 font-label text-label-sm text-on-surface-dark hover:border-accent hover:text-accent"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>

                {savedInquiries.length === 0 ? (
                  <p className="py-8 text-center font-body text-body-sm text-text-secondary-dark">
                    No project briefs saved in this browser yet.
                  </p>
                ) : (
                  <div
                    data-lenis-prevent
                    className="flex max-h-[420px] flex-col gap-3 overflow-y-auto pr-1"
                  >
                    {savedInquiries.map((item) => (
                      <div
                        key={item.referenceId}
                        className="rounded-lg border border-outline-dark bg-surface-dark p-4"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-label text-label-sm tabular-nums text-accent">
                            {item.referenceId}
                          </span>
                          <span className="font-body text-body-sm text-text-secondary-dark">
                            {item.submittedAt}
                          </span>
                        </div>
                        <p className="font-title text-title-md text-on-surface-dark">
                          {item.requiredServices}
                        </p>
                        <p className="mb-2 font-body text-body-sm text-text-secondary-dark">
                          {item.fullName}
                          {item.company ? ` · ${item.company}` : ''} · {item.projectType}
                          {item.location ? ` · ${item.location}` : ''}
                        </p>
                        <p className="mb-2 font-body text-body-sm text-on-surface-dark/90">
                          {item.projectDetails}
                        </p>
                        {item.attachedFiles.length > 0 && (
                          <p className="mb-3 font-body text-body-sm text-text-secondary-dark">
                            Files: {item.attachedFiles.map((f) => f.name).join(', ')}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopyBrief(item)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-outline-dark px-3 py-1 font-label text-label-sm text-on-surface-dark hover:border-accent hover:text-accent"
                          >
                            {copiedId === item.referenceId ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                          <a
                            href={buildMailtoHref(item)}
                            className="inline-flex items-center gap-1.5 rounded-full border border-outline-dark px-3 py-1 font-label text-label-sm text-on-surface-dark hover:border-accent hover:text-accent"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Send Email</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteSaved(item.referenceId)}
                            className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-label text-label-sm text-text-secondary-dark hover:text-error-dark"
                            aria-label={`Delete brief ${item.referenceId}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
                <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Full Name *
                    </span>
                    <input
                      ref={nameInputRef}
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Jordan Rivera"
                      aria-invalid={errors.fullName ? 'true' : undefined}
                      className={`w-full rounded-md border bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                        errors.fullName ? 'border-error-dark' : 'border-outline-dark'
                      }`}
                    />
                    {errors.fullName && (
                      <span role="alert" className="font-body text-body-sm text-error-dark">
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Business / Company Name
                    </span>
                    <input
                      id="inquiry-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="SunGrid EPC Partners"
                      className="w-full rounded-md border border-outline-dark bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Email Address *
                    </span>
                    <div className="relative flex items-center">
                      <Mail
                        className="pointer-events-none absolute left-4 h-4 w-4 text-text-secondary-dark"
                        aria-hidden="true"
                      />
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="jordan@sungridepc.com"
                        aria-invalid={errors.email ? 'true' : undefined}
                        className={`w-full rounded-md border bg-surface-dark py-3 pl-11 pr-4 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
                          errors.email ? 'border-error-dark' : 'border-outline-dark'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <span role="alert" className="font-body text-body-sm text-error-dark">
                        {errors.email}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-on-surface-dark">
                      Phone Number
                    </span>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 014-8920"
                      className="w-full rounded-md border border-outline-dark bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-on-surface-dark">
                    Project Location / AHJ Jurisdiction
                  </span>
                  <input
                    id="inquiry-location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State or utility / AHJ name"
                    className="w-full rounded-md border border-outline-dark bg-surface-dark px-4 py-3 font-body text-body-md text-on-surface-dark placeholder:text-text-secondary-dark transition-colors duration-state-change focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </label>

                <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2">
                  <CustomSelect
                    id="inquiry-project-type"
                    label="Project Type *"
                    placeholder="Select project type"
                    options={PROJECT_TYPES}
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
                    id="inquiry-service"
                    label="Required Service *"
                    placeholder="Select engineering service"
                    options={SERVICE_OPTIONS}
                    value={selectedService}
                    onChange={(val) => {
                      onServiceChange(val);
                      if (errors.requiredServices) {
                        setErrors((p) => ({ ...p, requiredServices: undefined }));
                      }
                    }}
                    error={errors.requiredServices}
                  />
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-on-surface-dark">
                    Project Details *
                  </span>
                  <textarea
                    id="inquiry-details"
                    name="projectDetails"
                    rows={4}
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

                {/* Reference Files Selector */}
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-on-surface-dark">
                    Reference Drawings or Site Files (Optional)
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg,.zip"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-outline-dark bg-surface-dark/60 px-4 py-3 font-body text-body-sm text-text-secondary-dark transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Paperclip className="h-4 w-4" aria-hidden="true" />
                    <span>List reference files (PDF, DWG, DXF, images)</span>
                  </button>
                  {attachedFiles.length > 0 && (
                    <ul className="mt-1 space-y-1.5">
                      {attachedFiles.map((file) => (
                        <li
                          key={file.name}
                          className="flex items-center justify-between gap-2 rounded-md border border-outline-dark bg-surface-dark px-3 py-1.5 font-body text-body-sm text-on-surface-dark"
                        >
                          <span className="truncate">
                            {file.name}{' '}
                            <span className="text-text-secondary-dark">({file.sizeLabel})</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(file.name)}
                            aria-label={`Remove ${file.name}`}
                            className="cursor-pointer text-text-secondary-dark hover:text-error-dark"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="font-body text-body-sm text-text-secondary-dark">
                    Files remain on your device until you attach them to your email draft.
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-gutter-md pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-on-accent transition-colors duration-state-change ease-state-change hover:bg-soft-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark active:scale-95 sm:w-auto"
                  >
                    <span className="font-label text-label-lg">Submit Project Details</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                  <span className="font-body text-body-sm text-text-secondary-dark">
                    Briefs are saved locally with instant email &amp; JSON export.
                  </span>
                </div>

                {/* Confirmation Receipt */}
                {latestReceipt && (
                  <div
                    role="status"
                    className="flex flex-col gap-3 rounded-lg border border-accent bg-surface-dark p-4 text-on-surface-dark"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-label text-label-sm tabular-nums text-accent">
                          Brief Prepared · {latestReceipt.referenceId}
                        </p>
                        <p className="mt-1 font-body text-body-sm text-text-secondary-dark">
                          Your brief for{' '}
                          <span className="text-on-surface-dark">
                            {latestReceipt.requiredServices}
                          </span>{' '}
                          is saved locally. Open the email draft, copy the summary, or download
                          JSON.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLatestReceipt(null)}
                        aria-label="Dismiss confirmation"
                        className="cursor-pointer rounded-full p-1 text-text-secondary-dark hover:text-on-surface-dark"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={buildMailtoHref(latestReceipt)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 font-label text-label-sm text-on-accent hover:bg-soft-white"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyBrief(latestReceipt)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-outline-dark px-3.5 py-1.5 font-label text-label-sm text-on-surface-dark hover:border-accent hover:text-accent"
                      >
                        {copiedId === latestReceipt.referenceId ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadJson(latestReceipt)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-outline-dark px-3.5 py-1.5 font-label text-label-sm text-on-surface-dark hover:border-accent hover:text-accent"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download JSON</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
