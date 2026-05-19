"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

const CARD_FRAME =
  "w-full max-w-md flex flex-col min-h-[min(100dvh,900px)] rounded-2xl border border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-[#0a1628] shadow-2xl shadow-black/50 overflow-hidden";

const GLOW_BUTTON =
  "group relative w-full rounded-xl bg-emerald-500 px-6 py-5 text-center font-bold text-sm uppercase tracking-wider text-slate-950 transition-all duration-300 hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.45),0_0_48px_rgba(52,211,153,0.2),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_0_32px_rgba(52,211,153,0.6),0_0_64px_rgba(52,211,153,0.3),inset_0_1px_0_rgba(255,255,255,0.3)] active:scale-[0.98]";

export default function OperatorDashboard() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <div className="min-h-full flex flex-col items-center justify-center bg-slate-950 px-4 py-8 sm:px-6">
      <div className={CARD_FRAME}>
        {currentStep === 1 && (
          <DashboardStep onStartCheckIn={() => setCurrentStep(2)} />
        )}
        {currentStep === 2 && (
          <IdentifyVehicleStep
            onBack={() => setCurrentStep(1)}
            onProceed={() => setCurrentStep(3)}
          />
        )}
        {currentStep === 3 && (
          <DiagnosticHubStep
            onBack={() => setCurrentStep(2)}
            onGenerateWorkOrder={() => setCurrentStep(4)}
          />
        )}
        {currentStep === 4 && (
          <WashSpecificationsStep
            onBack={() => setCurrentStep(3)}
            onStartWash={() => setCurrentStep(5)}
          />
        )}
        {currentStep === 5 && (
          <CustomerSummaryStep
            onBack={() => setCurrentStep(4)}
            onShareWhatsApp={() => {
              alert(
                "WhatsApp API integration pending... returning to Dashboard.",
              );
              setCurrentStep(1);
            }}
          />
        )}
      </div>
    </div>
  );
}

function DashboardStep({ onStartCheckIn }: { onStartCheckIn: () => void }) {
  return (
    <>
      <header className="flex items-center gap-3 px-5 pt-6 pb-4 border-b border-slate-800/60">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-800 ring-2 ring-emerald-500/30"
          aria-hidden
        >
          <svg
            className="h-6 w-6 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
            />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-widest text-emerald-400/80">
            DetailerOS Pro
          </p>
          <h1 className="truncate text-sm font-semibold text-slate-100 sm:text-base">
            Liam C. - SYDNEY EAST Station
          </h1>
        </div>
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]"
          aria-label="Online"
        />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-5 py-10">
        <div className="text-center space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            Operator Console
          </p>
          <h2 className="text-xl font-light text-slate-200 tracking-tight">
            Ready for next vehicle
          </h2>
        </div>

        <div className="w-full space-y-4">
          <button type="button" onClick={onStartCheckIn} className={GLOW_BUTTON}>
            <GlowButtonShine />
            <span className="relative">START NEW VEHICLE CHECK-IN</span>
          </button>

          <button
            type="button"
            className="w-full rounded-xl border border-slate-600/80 bg-transparent px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-slate-300 transition-colors hover:border-emerald-500/50 hover:bg-slate-800/40 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            VIEW TODAY&apos;S QUEUE
          </button>
        </div>
      </main>

      <section className="px-5 pb-6" aria-labelledby="overview-heading">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-sm">
          <h3
            id="overview-heading"
            className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500"
          >
            Today&apos;s Overview
          </h3>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3">
            <Stat label="Vehicles Completed" value="8" accent />
            <Stat label="Vehicles Queued" value="3" />
            <Stat label="Current Session" value="Model S" isText />
          </dl>
        </div>
      </section>
    </>
  );
}

function IdentifyVehicleStep({
  onBack,
  onProceed,
}: {
  onBack: () => void;
  onProceed: () => void;
}) {
  return (
    <>
      <StepBackHeader
        title="DetailerOS Pro | IDENTIFY VEHICLE"
        onBack={onBack}
        backLabel="Back to dashboard"
      />

      <main className="flex flex-1 flex-col gap-5 px-5 py-6 overflow-y-auto">
        {/* Camera viewfinder */}
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-700/80 bg-slate-950 shadow-inner"
          role="img"
          aria-label="Camera scanner simulating windshield VIN scan"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800/40 via-slate-900 to-[#0a1628]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(15,23,42,0.4) 2px, rgba(15,23,42,0.4) 4px)",
            }}
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,23,0.85)_100%)]"
            aria-hidden
          />

          {/* Viewfinder corners */}
          <ViewfinderCorner className="top-3 left-3 border-t-2 border-l-2" />
          <ViewfinderCorner className="top-3 right-3 border-t-2 border-r-2" />
          <ViewfinderCorner className="bottom-3 left-3 border-b-2 border-l-2" />
          <ViewfinderCorner className="bottom-3 right-3 border-b-2 border-r-2" />

          {/* Scan laser */}
          <div className="scan-laser-track absolute inset-x-4 inset-y-4" aria-hidden>
            <div className="scan-laser-beam" />
          </div>

          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.15em] text-slate-400/90">
            Searching for VIN / Barcode...
          </p>
        </div>

        {/* Scan results */}
        <div className="rounded-xl border border-emerald-500/35 bg-slate-900/90 p-4 shadow-[0_0_20px_rgba(52,211,153,0.08)]">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Detected VIN
              </p>
              <p className="mt-1 font-mono text-sm font-medium tracking-wide text-emerald-300 break-all sm:text-base">
                Z4D3F7FS0SC508626
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-emerald-500/40">
              <svg
                className="h-4 w-4 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </span>
          </div>
          <span className="inline-flex items-center rounded-md bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-400 ring-1 ring-emerald-500/30">
            Aura Sedan - VERIFIED
          </span>
        </div>

        {/* Technical fields */}
        <div className="space-y-3">
          <ReadOnlyField label="Make & Model" value="Aura Sedan" />
          <ReadOnlyField
            label="Color"
            value="Starlight Silver"
            trailing={
              <span
                className="h-4 w-4 shrink-0 rounded-full bg-gradient-to-br from-slate-300 via-slate-400 to-slate-600 ring-1 ring-white/20 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35)]"
                aria-hidden
              />
            }
          />
          <ReadOnlyField label="Odometer" value="3,290 km" />
        </div>
      </main>

      <section className="px-5 pb-6 pt-2">
        <button type="button" onClick={onProceed} className={GLOW_BUTTON}>
          <GlowButtonShine />
          <span className="relative">PROCEED TO DIAGNOSTIC</span>
        </button>
      </section>
    </>
  );
}

type DamageSeverity = "minor" | "medium" | "heavy";

const SEVERITY_OPTIONS: {
  id: DamageSeverity;
  label: string;
  detail: string;
}[] = [
  { id: "minor", label: "Minor", detail: "Scratches/Chips" },
  { id: "medium", label: "Medium", detail: "Swirl Marks" },
  { id: "heavy", label: "Heavy", detail: "Oxidation/Dents" },
];

function DiagnosticHubStep({
  onBack,
  onGenerateWorkOrder,
}: {
  onBack: () => void;
  onGenerateWorkOrder: () => void;
}) {
  const [severity, setSeverity] = useState<DamageSeverity>("medium");

  return (
    <>
      <StepBackHeader
        title="DetailerOS Pro | DIAGNOSTIC PANEL"
        onBack={onBack}
        backLabel="Back to identify vehicle"
      />

      <VehicleSubRibbon text="Aura Sedan • Starlight Silver • VIN: Z4D3F..." />

      <main className="flex flex-1 flex-col gap-4 px-5 py-4 overflow-y-auto">
        {/* 3D viewport placeholder */}
        <div
          className="diagnostic-viewport-grid relative aspect-[5/4] w-full overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/50 shadow-inner"
          role="img"
          aria-label="3D vehicle diagnostic viewport with damage hotspots"
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(2,6,23,0.75)_100%)]"
            aria-hidden
          />

          <svg
            className="absolute inset-0 m-auto h-[58%] w-[88%] text-slate-500/90"
            viewBox="0 0 320 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <ellipse cx="160" cy="118" rx="118" ry="12" fill="rgba(15,23,42,0.6)" />
            <path
              d="M48 88c8-28 36-44 72-44h48c36 0 64 16 72 44"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M40 88h240l-8 18H48l-8-18z"
              fill="rgba(51,65,85,0.45)"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M72 44c12-14 28-20 48-20h32c20 0 36 6 48 20"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.7"
            />
            <rect x="118" y="52" width="84" height="28" rx="4" fill="rgba(71,85,105,0.35)" stroke="currentColor" strokeWidth="1" />
            <circle cx="88" cy="92" r="18" stroke="currentColor" strokeWidth="2" />
            <circle cx="88" cy="92" r="10" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <circle cx="232" cy="92" r="18" stroke="currentColor" strokeWidth="2" />
            <circle cx="232" cy="92" r="10" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <path d="M56 70 L72 44 M264 70 L248 44" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          </svg>

          <p className="absolute bottom-2 left-0 right-0 text-center text-[9px] font-medium uppercase tracking-[0.2em] text-slate-600">
            3D Diagnostic View — Tap hotspot to log
          </p>

          <DamageHotspot
            label="Hood"
            className="left-[38%] top-[22%]"
            style={{ animationDelay: "0s" }}
          />
          <DamageHotspot
            label="Front Wheel"
            className="left-[18%] top-[58%]"
            style={{ animationDelay: "0.4s" }}
          />
          <DamageHotspot
            label="Door Panel"
            className="left-[52%] top-[48%]"
            style={{ animationDelay: "0.8s" }}
          />
        </div>

        {/* Damage severity */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Damage Severity Selector
          </h3>
          <div className="flex flex-col gap-2" role="group" aria-label="Damage severity">
            {SEVERITY_OPTIONS.map((option) => {
              const selected = severity === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSeverity(option.id)}
                  className={`w-full rounded-lg border px-3.5 py-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 ${
                    selected
                      ? "border-emerald-500/50 bg-emerald-500/10 text-slate-100 shadow-[0_0_16px_rgba(52,211,153,0.12)]"
                      : "border-slate-700/80 bg-slate-950/60 text-slate-400 hover:border-slate-600 hover:bg-slate-800/50 hover:text-slate-200"
                  }`}
                  aria-pressed={selected}
                >
                  <span className="text-xs font-semibold tracking-wide text-inherit">
                    {option.label} ({option.detail})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live estimate */}
        <div className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-950/70 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Est. Price
            </p>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-emerald-400">
              $145.00 AUD
            </p>
          </div>
          <div className="h-8 w-px bg-slate-700/80" aria-hidden />
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Est. Time
            </p>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-slate-200">
              1h 10m
            </p>
          </div>
        </div>
      </main>

      <section className="px-5 pb-6 pt-1">
        <button type="button" onClick={onGenerateWorkOrder} className={GLOW_BUTTON}>
          <GlowButtonShine />
          <span className="relative">GENERATE WORK ORDER</span>
        </button>
      </section>
    </>
  );
}

const CHEMICAL_OPTIONS = [
  { id: "ph-neutral", label: "pH Neutral Foam 1:15", defaultChecked: true },
  { id: "acid-free", label: "Acid-Free Wheel Cleaner", defaultChecked: true },
  { id: "iron-decon", label: "Iron Decon Spray (Front)", defaultChecked: false },
  { id: "apc-safe", label: "Detailing Cameras Safe APC", defaultChecked: false },
] as const;

const OPERATIONAL_TASKS = [
  "Apply Bug & Tar Remover (Front Bumper) - Wait 3min",
  "Deep Wheel Decon (Chemical + Agitate)",
  "Foam & High-Pressure Rinse",
  "FSD Camera Glass Inspection/Clean",
  "Microfiber Dry (Cross-hatch pattern)",
] as const;

function WashSpecificationsStep({
  onBack,
  onStartWash,
}: {
  onBack: () => void;
  onStartWash: () => void;
}) {
  const [chemicals, setChemicals] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      CHEMICAL_OPTIONS.map((item) => [item.id, item.defaultChecked]),
    ),
  );

  const toggleChemical = (id: string) => {
    setChemicals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <StepBackHeader
        title="DetailerOS Pro | WASH SPECIFICATIONS"
        onBack={onBack}
        backLabel="Back to diagnostic panel"
      />

      <VehicleSubRibbon text="WASH SPEC: [VIN Z4D...] Aura Sedan" />

      <main className="flex flex-1 flex-col gap-5 px-5 py-4 overflow-y-auto">
        {/* Section 1 — Chemical mixer */}
        <section aria-labelledby="chemical-mixer-heading">
          <h2
            id="chemical-mixer-heading"
            className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400"
          >
            1. CHEMICAL MIXER LIST{" "}
            <span className="bg-gradient-to-r from-slate-500 via-slate-300 to-slate-500 bg-clip-text font-semibold text-transparent">
              (COLOR: SILVER)
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {CHEMICAL_OPTIONS.map((item) => (
              <PremiumCheckbox
                key={item.id}
                id={`chemical-${item.id}`}
                label={item.label}
                checked={chemicals[item.id] ?? false}
                onChange={() => toggleChemical(item.id)}
              />
            ))}
          </div>
        </section>

        {/* Section 2 — Operational tasks */}
        <section aria-labelledby="operational-tasks-heading">
          <h2
            id="operational-tasks-heading"
            className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500"
          >
            2. OPERATIONAL TASK LIST
          </h2>
          <ol className="space-y-2">
            {OPERATIONAL_TASKS.map((task, index) => (
              <li
                key={task}
                className="flex gap-3 rounded-lg border border-slate-800 bg-slate-950/70 px-3.5 py-3 transition-colors hover:border-slate-700 hover:bg-slate-900/60"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-900 text-[10px] font-bold tabular-nums text-slate-500">
                  {index + 1}
                </span>
                <span className="text-xs font-medium leading-relaxed text-slate-300">
                  {task}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Estimated wash time */}
        <div className="flex items-center gap-3 rounded-lg border border-slate-800/80 bg-slate-900/50 px-4 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400/80">
            <ClockIcon />
          </span>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400/70">
            ESTIMATED WASH TIME: 1h 10m
          </p>
        </div>
      </main>

      <section className="px-5 pb-6 pt-1">
        <button
          type="button"
          onClick={onStartWash}
          className={`${GLOW_BUTTON} py-6 text-base`}
        >
          <GlowButtonShine />
          <span className="relative">START WASH / LOG TIME</span>
        </button>
        <p className="mt-2 text-center text-[10px] font-medium uppercase tracking-wider text-slate-600">
          Logs operator efficiency
        </p>
      </section>
    </>
  );
}

const WHATSAPP_BUTTON =
  "w-full rounded-xl border-2 border-[#25D366]/70 bg-transparent px-6 py-4 text-center text-sm font-semibold uppercase tracking-wider text-[#25D366] transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366]/10 hover:shadow-[0_0_20px_rgba(37,211,102,0.15)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:scale-[0.98]";

function CustomerSummaryStep({
  onBack,
  onShareWhatsApp,
}: {
  onBack: () => void;
  onShareWhatsApp: () => void;
}) {
  return (
    <>
      <StepBackHeader
        title="DetailerOS Pro | CUSTOMER SUMMARY"
        onBack={onBack}
        backLabel="Back to wash specifications"
      />

      <VehicleSubRibbon text="Aura Sedan (VIN: Z4D...) • Client: Mr. Smith" />

      <main className="flex flex-1 flex-col gap-5 px-5 py-4 overflow-y-auto">
        {/* Section 1 — Damage record */}
        <section
          className="rounded-xl border border-slate-800 bg-slate-900/80 p-4"
          aria-labelledby="damage-record-heading"
        >
          <h2
            id="damage-record-heading"
            className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500"
          >
            PRE-EXISTING DAMAGE RECORD
          </h2>

          <div className="relative aspect-[5/3] w-full overflow-hidden rounded-lg bg-slate-800">
            <svg
              className="absolute inset-0 m-auto h-[78%] w-[70%] text-slate-600"
              viewBox="0 0 200 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <rect
                x="50"
                y="20"
                width="100"
                height="80"
                rx="18"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="rgba(30,41,59,0.5)"
              />
              <rect
                x="72"
                y="28"
                width="56"
                height="28"
                rx="4"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.6"
              />
              <rect x="58" y="72" width="22" height="18" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <rect x="120" y="72" width="22" height="18" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <line x1="100" y1="20" x2="100" y2="8" stroke="currentColor" strokeWidth="1" opacity="0.35" />
            </svg>

            <span
              className="damage-hotspot absolute left-1/2 top-[28%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-orange-400 to-red-500 ring-2 ring-red-400/50"
              aria-hidden
            />
          </div>

          <p className="mt-3 flex items-start gap-2 text-xs font-medium leading-relaxed text-slate-400">
            <span aria-hidden>📸</span>
            <span>
              Minor Rock Chip{" "}
              <span className="text-emerald-400/90">(Verified before wash)</span>
            </span>
          </p>
        </section>

        {/* Section 2 — Receipt */}
        <section
          className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
          aria-labelledby="service-breakdown-heading"
        >
          <h2
            id="service-breakdown-heading"
            className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500"
          >
            SERVICE BREAKDOWN
          </h2>

          <div className="space-y-0">
            <ReceiptRow
              label="Signature Wash + Chemical Decon"
              value="$145.00"
              prominent
            />
            <ReceiptRow label="pH Neutral Foam Wash" value="" indent muted />
            <ReceiptRow label="Acid-Free Wheel Decon" value="" indent muted />
            <ReceiptRow
              label="FSD Camera Service"
              value="Included"
              prominent
              last
            />
          </div>

          <div className="mt-4 border-t border-dashed border-slate-700 pt-4">
            <p className="font-mono text-lg font-bold uppercase tracking-wide text-emerald-400 sm:text-xl">
              QUOTED ESTIMATE: $145.00 AUD
            </p>
          </div>
        </section>
      </main>

      <section className="space-y-3 px-5 pb-6 pt-1">
        <button type="button" className={`${GLOW_BUTTON} py-6 text-base`}>
          <GlowButtonShine />
          <span className="relative">ACCEPT QUOTE & SCHEDULE DELIVERY</span>
        </button>

        <button type="button" onClick={onShareWhatsApp} className={WHATSAPP_BUTTON}>
          SHARE VIA WHATSAPP CLIENT
        </button>
      </section>
    </>
  );
}

function ReceiptRow({
  label,
  value,
  indent,
  muted,
  prominent,
  last,
}: {
  label: string;
  value: string;
  indent?: boolean;
  muted?: boolean;
  prominent?: boolean;
  last?: boolean;
}) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 border-b border-dotted border-slate-800/80 py-2.5 ${
        last ? "border-b-0" : ""
      }`}
    >
      <span
        className={`min-w-0 flex-1 text-xs leading-snug ${
          indent ? "pl-4" : ""
        } ${
          muted
            ? "text-slate-600"
            : prominent
              ? "font-medium text-slate-200"
              : "text-slate-400"
        }`}
      >
        {indent ? `— ${label}` : label}
      </span>
      {value ? (
        <span
          className={`shrink-0 font-mono text-xs tabular-nums ${
            value === "Included"
              ? "font-semibold text-emerald-400/80"
              : prominent
                ? "font-semibold text-slate-100"
                : "text-slate-500"
          }`}
        >
          {value}
        </span>
      ) : null}
    </div>
  );
}

function VehicleSubRibbon({ text }: { text: string }) {
  return (
    <div className="border-b border-slate-800/80 bg-slate-900/60 px-5 py-2">
      <p className="truncate text-[11px] font-medium text-slate-500">{text}</p>
    </div>
  );
}

function PremiumCheckbox({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-3 transition-all duration-200 ${
        checked
          ? "border-emerald-500/40 bg-emerald-500/5 hover:border-emerald-500/55"
          : "border-slate-800 bg-slate-950/70 hover:border-slate-600 hover:bg-slate-900/60"
      }`}
    >
      <input
        id={id}
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <span
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
          checked
            ? "border-emerald-500 bg-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.25)]"
            : "border-slate-600 bg-slate-900"
        }`}
        aria-hidden
      >
        {checked && (
          <svg
            className="h-3 w-3 text-emerald-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        )}
      </span>
      <span
        className={`text-[11px] font-medium leading-snug ${
          checked ? "text-slate-200" : "text-slate-400"
        }`}
      >
        {label}
      </span>
    </label>
  );
}

function ClockIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function StepBackHeader({
  title,
  onBack,
  backLabel,
}: {
  title: string;
  onBack: () => void;
  backLabel: string;
}) {
  return (
    <header className="flex items-center gap-3 px-5 pt-6 pb-4 border-b border-slate-800/60">
      <button
        type="button"
        onClick={onBack}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
        aria-label={backLabel}
      >
        <BackArrowIcon />
      </button>
      <h1 className="min-w-0 flex-1 truncate text-xs font-semibold uppercase tracking-widest text-slate-300 sm:text-sm">
        {title}
      </h1>
    </header>
  );
}

function BackArrowIcon() {
  return (
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );
}

function GlowButtonShine() {
  return (
    <span
      className="absolute inset-0 rounded-xl bg-emerald-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
      aria-hidden
    />
  );
}

function DamageHotspot({
  label,
  className,
  style,
}: {
  label: string;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={`Log damage: ${label}`}
      style={style}
      className={`damage-hotspot absolute z-10 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-red-500 ring-2 ring-orange-300/40 transition-transform hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${className}`}
    >
      <span className="absolute h-6 w-6 rounded-full bg-red-500/20" aria-hidden />
    </button>
  );
}

function ViewfinderCorner({ className }: { className: string }) {
  return (
    <span
      className={`absolute h-8 w-8 border-emerald-400/70 rounded-sm ${className}`}
      aria-hidden
    />
  );
}

function ReadOnlyField({
  label,
  value,
  trailing,
}: {
  label: string;
  value: string;
  trailing?: ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-950/80 px-3.5 py-3">
        <span className="min-w-0 flex-1 text-sm font-medium text-slate-200">
          {value}
        </span>
        {trailing}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
  isText,
}: {
  label: string;
  value: string;
  accent?: boolean;
  isText?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1 rounded-lg bg-slate-950/50 px-3 py-2.5 sm:px-2 sm:py-2 sm:text-center">
      <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 leading-tight">
        {label}
      </dt>
      <dd
        className={
          isText
            ? "text-base font-semibold text-slate-200 truncate"
            : accent
              ? "text-2xl font-bold tabular-nums text-emerald-400"
              : "text-2xl font-bold tabular-nums text-slate-100"
        }
      >
        {value}
      </dd>
    </div>
  );
}
