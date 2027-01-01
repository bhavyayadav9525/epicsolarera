import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { BLUEPRINT_SHEETS, type BlueprintSheet } from '../data/siteData';

function BlueprintSchematic({ sheet }: { sheet: BlueprintSheet }) {
  const strokeMain = '#00BE64';
  const strokeSub = '#B4CCC0';
  const strokeGrid = '#364B42';

  return (
    <svg
      viewBox="0 0 640 380"
      className="h-full w-full"
      role="img"
      aria-label={`Representative schematic layout for ${sheet.code} ${sheet.title}`}
    >
      {/* Subtle drafting grid */}
      <defs>
        <pattern id="bp-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke={strokeGrid} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="640" height="380" fill="#10251D" />
      <rect width="640" height="380" fill="url(#bp-grid)" opacity="0.65" />

      {/* Outer drawing border + title block */}
      <rect x="16" y="16" width="608" height="348" fill="none" stroke={strokeSub} strokeWidth="1.2" opacity="0.6" />
      <rect x="464" y="294" width="160" height="70" fill="#18392B" stroke={strokeSub} strokeWidth="1" opacity="0.9" />
      <line x1="464" y1="322" x2="624" y2="322" stroke={strokeSub} strokeWidth="0.7" opacity="0.5" />
      <text x="476" y="313" fill={strokeMain} fontSize="11" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
        {sheet.code} · {sheet.category.toUpperCase()}
      </text>
      <text x="476" y="340" fill="#F5F5EF" fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
        EPIC SOLAR ERA
      </text>
      <text x="476" y="354" fill={strokeSub} fontSize="8.5" fontFamily="Arial, Helvetica, sans-serif">
        REPRESENTATIVE SHEET
      </text>

      {sheet.schematic === 'cover' && (
        <g>
          <rect x="48" y="48" width="236" height="190" fill="#18392B" stroke={strokeMain} strokeWidth="1.2" />
          <text x="64" y="76" fill={strokeMain} fontSize="12" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
            PROJECT SCOPE SUMMARY
          </text>
          <line x1="64" y1="88" x2="268" y2="88" stroke={strokeGrid} strokeWidth="1" />
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect x="64" y={104 + row * 24} width="84" height="7" rx="2" fill={strokeSub} opacity="0.45" />
              <rect x="164" y={104 + row * 24} width="100" height="7" rx="2" fill={strokeSub} opacity="0.22" />
            </g>
          ))}

          <rect x="312" y="48" width="280" height="220" fill="none" stroke={strokeSub} strokeWidth="1" opacity="0.6" />
          <text x="328" y="74" fill="#F5F5EF" fontSize="11" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
            DRAWING INDEX
          </text>
          {['PV-00  Cover Sheet', 'PV-01  Site Plan', 'PV-02  PV Array Layout', 'E-01   Single-Line Diagram', 'E-02   Wiring Details', 'S-01   Structural Details', 'L-01   Labels & Placards', 'EQ-01  Equipment Schedule'].map((label, idx) => (
            <text key={label} x="328" y={98 + idx * 20} fill={idx === 0 ? strokeMain : strokeSub} fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
              {label}
            </text>
          ))}
        </g>
      )}

      {sheet.schematic === 'site' && (
        <g>
          {/* Property boundary */}
          <polygon
            points="64,68 412,56 432,304 56,316"
            fill="none"
            stroke={strokeSub}
            strokeWidth="1.3"
            strokeDasharray="8 5"
          />
          {/* Structure footprint */}
          <rect x="128" y="108" width="224" height="148" fill="#18392B" stroke={strokeMain} strokeWidth="1.5" />
          <line x1="128" y1="182" x2="352" y2="182" stroke={strokeSub} strokeWidth="0.9" opacity="0.6" />
          {/* Setback indicator */}
          <line x1="128" y1="274" x2="210" y2="274" stroke={strokeMain} strokeWidth="1" />
          <text x="148" y="290" fill={strokeMain} fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            ACCESS PATH
          </text>
          {/* Equipment nodes */}
          <circle cx="372" cy="148" r="10" fill="#18392B" stroke={strokeMain} strokeWidth="1.5" />
          <text x="390" y="152" fill="#F5F5EF" fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            MSP / METER
          </text>
          <rect x="364" y="182" width="18" height="24" fill="#18392B" stroke={strokeMain} strokeWidth="1.2" />
          <text x="390" y="198" fill="#F5F5EF" fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            INVERTER
          </text>
          {/* North arrow */}
          <g transform="translate(556, 86)">
            <circle cx="0" cy="0" r="24" fill="none" stroke={strokeSub} strokeWidth="1" />
            <polygon points="0,-17 6,10 0,4 -6,10" fill={strokeMain} />
            <text x="-4" y="38" fill={strokeSub} fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
              N
            </text>
          </g>
        </g>
      )}

      {sheet.schematic === 'array' && (
        <g>
          {/* Roof plane */}
          <polygon points="64,76 420,76 456,296 44,296" fill="#18392B" stroke={strokeSub} strokeWidth="1.4" />
          {/* Fire setback dashed frame */}
          <polygon
            points="92,102 396,102 424,268 74,268"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          {/* Module grid */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={108 + col * 48}
                y={118 + row * 46}
                width="42"
                height="38"
                rx="2"
                fill="#10251D"
                stroke={strokeMain}
                strokeWidth="1.1"
              />
            ))
          )}
          <text x="64" y="328" fill={strokeSub} fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
            18 MODULES · RACKING &amp; SETBACKS SHOWN
          </text>
        </g>
      )}

      {sheet.schematic === 'sld' && (
        <g>
          {/* PV Strings */}
          <rect x="48" y="96" width="104" height="58" fill="#18392B" stroke={strokeMain} strokeWidth="1.3" />
          <text x="64" y="122" fill="#F5F5EF" fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
            PV ARRAY
          </text>
          <text x="64" y="138" fill={strokeMain} fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            DC STRINGS
          </text>

          <line x1="152" y1="125" x2="212" y2="125" stroke={strokeMain} strokeWidth="1.6" />
          {/* Inverter */}
          <rect x="212" y="92" width="104" height="66" fill="#18392B" stroke={strokeMain} strokeWidth="1.4" />
          <line x1="212" y1="158" x2="316" y2="92" stroke={strokeSub} strokeWidth="0.9" opacity="0.5" />
          <text x="234" y="118" fill={strokeMain} fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
            DC / AC
          </text>
          <text x="230" y="142" fill="#F5F5EF" fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">
            INVERTER
          </text>

          <line x1="316" y1="125" x2="372" y2="125" stroke={strokeMain} strokeWidth="1.6" />
          {/* AC Disconnect */}
          <rect x="372" y="102" width="76" height="46" fill="#18392B" stroke={strokeSub} strokeWidth="1.2" />
          <text x="383" y="122" fill="#F5F5EF" fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            AC DISC.
          </text>
          <text x="388" y="136" fill={strokeMain} fontSize="8.5" fontFamily="Arial, Helvetica, sans-serif">
            LOCKABLE
          </text>

          <line x1="448" y1="125" x2="500" y2="125" stroke={strokeMain} strokeWidth="1.6" />
          {/* Utility meter */}
          <circle cx="534" cy="125" r="32" fill="#18392B" stroke={strokeMain} strokeWidth="1.4" />
          <text x="513" y="122" fill="#F5F5EF" fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">
            UTILITY
          </text>
          <text x="518" y="136" fill={strokeMain} fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            METER
          </text>

          {/* Ground line */}
          <line x1="264" y1="158" x2="264" y2="232" stroke={strokeSub} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="248" y1="232" x2="280" y2="232" stroke={strokeSub} strokeWidth="1.4" />
          <line x1="254" y1="240" x2="274" y2="240" stroke={strokeSub} strokeWidth="1.2" />
          <line x1="259" y1="248" x2="269" y2="248" stroke={strokeSub} strokeWidth="1" />
          <text x="208" y="272" fill={strokeSub} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">
            EQUIPMENT GROUNDING
          </text>
        </g>
      )}

      {sheet.schematic === 'wiring' && (
        <g>
          {/* Conduit runs */}
          <rect x="64" y="84" width="356" height="176" fill="none" stroke={strokeSub} strokeWidth="1" strokeDasharray="6 4" />
          <path d="M96 128 H372 V214 H488" fill="none" stroke={strokeMain} strokeWidth="2.5" />
          <path d="M96 164 H348 V232 H488" fill="none" stroke={strokeSub} strokeWidth="1.6" />
          <circle cx="96" cy="128" r="6" fill={strokeMain} />
          <circle cx="96" cy="164" r="6" fill={strokeSub} />
          <rect x="332" y="196" width="52" height="52" fill="#18392B" stroke={strokeMain} strokeWidth="1.2" />
          <text x="342" y="226" fill={strokeMain} fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            J-BOX
          </text>
          <text x="112" y="114" fill="#F5F5EF" fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">
            CONDUIT RUN · DERATING &amp; FILL SCHEDULE
          </text>
          <text x="112" y="188" fill={strokeSub} fontSize="9" fontFamily="Arial, Helvetica, sans-serif">
            BONDED EGC PATHWAY
          </text>
        </g>
      )}

      {sheet.schematic === 'structural' && (
        <g>
          {/* Roof cross-section */}
          <line x1="64" y1="220" x2="432" y2="112" stroke={strokeSub} strokeWidth="2.2" />
          <line x1="64" y1="242" x2="432" y2="134" stroke={strokeSub} strokeWidth="1.2" opacity="0.6" />
          {/* Rafters */}
          {[0, 1, 2, 3].map((i) => {
            const x = 112 + i * 86;
            const y = 206 - i * 25;
            return (
              <g key={i}>
                <line x1={x} y1={y - 24} x2={x} y2={y + 18} stroke={strokeMain} strokeWidth="2.2" />
                <rect x={x - 10} y={y - 28} width="20" height="8" fill={strokeMain} />
              </g>
            );
          })}
          {/* Solar rail + module */}
          <line x1="88" y1="184" x2="404" y2="90" stroke={strokeMain} strokeWidth="2.8" />
          <text x="64" y="294" fill="#F5F5EF" fontSize="10" fontFamily="Arial, Helvetica, sans-serif">
            ATTACHMENT PROFILE · SPAN &amp; LOAD CHECK
          </text>
        </g>
      )}

      {sheet.schematic === 'labels' && (
        <g>
          {[
            { x: 64, y: 76, w: 184, h: 78, title: 'WARNING', sub: 'SOLAR PV SYSTEM' },
            { x: 268, y: 76, w: 184, h: 78, title: 'RAPID SHUTDOWN', sub: 'INITIATION LOCATION' },
            { x: 64, y: 176, w: 184, h: 78, title: 'PV DISCONNECT', sub: 'DUAL POWER SOURCE' },
            { x: 268, y: 176, w: 184, h: 78, title: 'SYSTEM DIRECTORY', sub: 'EQUIPMENT MAP' },
          ].map((plaque) => (
            <g key={plaque.title}>
              <rect x={plaque.x} y={plaque.y} width={plaque.w} height={plaque.h} rx="6" fill="#18392B" stroke={strokeMain} strokeWidth="1.4" />
              <rect x={plaque.x + 8} y={plaque.y + 8} width={plaque.w - 16} height="22" rx="3" fill={strokeMain} />
              <text x={plaque.x + 18} y={plaque.y + 23} fill="#10251D" fontSize="10" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
                {plaque.title}
              </text>
              <text x={plaque.x + 18} y={plaque.y + 54} fill="#F5F5EF" fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">
                {plaque.sub}
              </text>
            </g>
          ))}
        </g>
      )}

      {sheet.schematic === 'equipment' && (
        <g>
          <rect x="48" y="64" width="544" height="208" fill="#18392B" stroke={strokeSub} strokeWidth="1" />
          <line x1="48" y1="98" x2="592" y2="98" stroke={strokeMain} strokeWidth="1.2" />
          <text x="64" y="85" fill={strokeMain} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">COMPONENT</text>
          <text x="220" y="85" fill={strokeMain} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">SPECIFICATION</text>
          <text x="424" y="85" fill={strokeMain} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">QTY</text>
          <text x="486" y="85" fill={strokeMain} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">LISTING</text>
          {[
            ['PV MODULES', 'PROJECT-SPECIFIED WATTAGE', 'TBD', 'UL 61730'],
            ['INVERTER / MICRO', 'STRING OR MODULE-LEVEL', 'TBD', 'UL 1741 SB'],
            ['RACKING SYSTEM', 'FLUSH / BALLAST / GROUND', 'TBD', 'UL 2703'],
            ['RAPID SHUTDOWN', 'MODULE-LEVEL INITIATION', 'TBD', 'NEC 690.12'],
            ['STORAGE (OPT.)', 'ESS & BACKUP INTERFACE', 'TBD', 'UL 9540'],
          ].map(([comp, spec, qty, listing], idx) => (
            <g key={comp}>
              <text x="64" y={126 + idx * 30} fill="#F5F5EF" fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">{comp}</text>
              <text x="220" y={126 + idx * 30} fill={strokeSub} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">{spec}</text>
              <text x="424" y={126 + idx * 30} fill={strokeSub} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">{qty}</text>
              <text x="486" y={126 + idx * 30} fill={strokeMain} fontSize="9.5" fontFamily="Arial, Helvetica, sans-serif">{listing}</text>
              {idx < 4 && (
                <line x1="48" y1={138 + idx * 30} x2="592" y2={138 + idx * 30} stroke={strokeGrid} strokeWidth="0.7" />
              )}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

interface BlueprintViewerSectionProps {
  onRequestPermitSet: () => void;
}

export function BlueprintViewerSection({ onRequestPermitSet }: BlueprintViewerSectionProps) {
  const [activeId, setActiveId] = useState<string>(BLUEPRINT_SHEETS[0].id);
  const activeSheet =
    BLUEPRINT_SHEETS.find((sheet) => sheet.id === activeId) ?? BLUEPRINT_SHEETS[0];

  return (
    <section
      id="plan-sets"
      className="border-t border-outline-light bg-surface py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-page-margin">
        <div className="mb-gutter-lg grid grid-cols-1 items-end gap-gutter-md lg:mb-gutter-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="mb-gutter-xs block font-label text-label-sm uppercase text-text-secondary">
              Interactive Permit-Set Breakdown
            </span>
            <h2 className="font-display text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-balance text-on-surface">
              See what goes inside a coordinated plan set.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-prose font-body text-body-md text-text-secondary">
              Explore a configurable overview of typical drawing sheets. Final package contents
              depend on project scope, equipment, and local jurisdictional requirements.
            </p>
          </div>
        </div>

        {/* Vertical Sheet Selector (Left) + Schematic & Description (Right) */}
        <div className="grid grid-cols-1 items-start gap-gutter-lg lg:grid-cols-12">
          {/* Left: Vertical Sheet Selector Buttons */}
          <div
            role="tablist"
            aria-label="Permit plan set drawing sheets"
            aria-orientation="vertical"
            data-lenis-prevent
            className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:sticky lg:top-28 lg:col-span-4 lg:flex lg:flex-col lg:gap-2.5 xl:col-span-3"
          >
            {BLUEPRINT_SHEETS.map((sheet) => {
              const selected = sheet.id === activeSheet.id;
              return (
                <button
                  key={sheet.id}
                  id={`sheet-tab-${sheet.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`sheet-panel-${sheet.id}`}
                  onClick={() => setActiveId(sheet.id)}
                  className={`group flex shrink-0 cursor-pointer items-center justify-between gap-3 whitespace-nowrap rounded-xl border px-4 py-3 text-left transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:whitespace-normal lg:w-full ${
                    selected
                      ? 'border-primary bg-primary text-on-primary shadow-sm'
                      : 'border-outline-light bg-surface-card text-on-surface hover:border-primary/60 hover:bg-surface-subtle/50'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`shrink-0 font-label text-label-sm tabular-nums ${
                        selected ? 'text-accent' : 'text-text-secondary group-hover:text-primary'
                      }`}
                    >
                      {sheet.code}
                    </span>
                    <span className="truncate font-title text-body-sm font-bold lg:whitespace-normal">
                      {sheet.title}
                    </span>
                  </span>
                  <ArrowRight
                    className={`hidden h-4 w-4 shrink-0 transition-transform duration-state-change lg:block ${
                      selected
                        ? 'translate-x-0 text-accent opacity-100'
                        : '-translate-x-1 text-text-secondary opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Drafting Schematic Design + Description & Contents */}
          <div
            id={`sheet-panel-${activeSheet.id}`}
            role="tabpanel"
            aria-labelledby={`sheet-tab-${activeSheet.id}`}
            className="flex flex-col gap-gutter-lg lg:col-span-8 xl:col-span-9"
          >
            {/* Schematic Design Viewer (horizontally scrollable on ultra-narrow phones) */}
            <div
              data-lenis-prevent
              className="overflow-x-auto rounded-xl border border-outline-dark bg-surface-dark shadow-md lg:overflow-hidden"
            >
              <div className="aspect-[16/9.5] w-full min-w-[460px] sm:min-w-0">
                <BlueprintSchematic sheet={activeSheet} />
              </div>
            </div>

            {/* Description & Typical Sheet Contents */}
            <div className="rounded-xl border border-outline-light bg-surface-card p-5 shadow-sm sm:p-6 lg:p-7">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-6">
                  <div className="mb-2 flex items-center gap-2 font-label text-label-sm text-text-secondary">
                    <span className="tabular-nums text-primary">{activeSheet.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSheet.category}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {activeSheet.title}
                  </h3>
                  <p className="mt-3 max-w-prose font-body text-body-md text-text-secondary">
                    {activeSheet.purpose}
                  </p>
                </div>

                <div className="border-t border-outline-light pt-5 md:col-span-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                  <p className="mb-3 font-label text-label-sm uppercase text-text-secondary">
                    Typical Sheet Contents
                  </p>
                  <ul className="space-y-2.5">
                    {activeSheet.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-body text-body-sm text-on-surface"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-outline-light pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-body text-body-sm text-text-secondary">
                  Representative schematic only. Not for construction or permitting.
                </p>
                <a
                  href="#contact"
                  onClick={onRequestPermitSet}
                  className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-label text-label-lg text-on-primary transition-colors duration-state-change hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-auto"
                >
                  <span>Submit Project Details</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
