import React from 'react';
import {
  TrendingUp,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface ComparisonRow {
  aspect: string;
  before: string;
  after: string;
}

const COMPARISONS: ComparisonRow[] = [
  {
    aspect: 'Document Opening & Scrutiny',
    before: 'Scrutiny officers manually open 12 to 24 separate PDF files, zoom into scanned text, and type certificate serials manually into notes.',
    after: 'Automated multi-modal OCR extracts all 58 statutory parameters and presents structured key-value entities in seconds.',
  },
  {
    aspect: 'Historical Record Comparison',
    before: 'Officers open prior-year approval letters in separate portal tabs to manually cross-check sanctioned intakes and program names.',
    after: 'Automated cross-record comparison immediately flags mismatches (e.g. 120 seats proposed vs 60 authorized in baseline record).',
  },
  {
    aspect: 'Trusted Source Verification',
    before: 'Fragmented manual checks: Visiting municipal fire websites, checking physical notary stamps, or emailing state directorates.',
    after: 'Unified trusted source gateway federates DigiLocker, state fire APIs, PWD databases, and CCA digital signature chains in one screen.',
  },
  {
    aspect: 'Compliance Checklist Execution',
    before: 'Repetitive mental evaluation of dynamic Approval Process Handbook norms across hundreds of institutional dossiers.',
    after: 'Configurable regulatory rules engine evaluates all configured norms in parallel and generates auditable Pass/Fail/Review results.',
  },
  {
    aspect: 'Infrastructure Evidence Review',
    before: 'Casual eyeballing of uploaded campus photos with zero spatial reference or floor plan dimension cross-checks.',
    after: 'Computer vision spatial analysis calculates visible workstation density and flags carpet area deficits for EVC physical inspection.',
  },
  {
    aspect: 'Workload & Triage Prioritization',
    before: 'First-in, first-out scrutiny where compliant institutions and high-risk dossiers consume equal hours of officer time.',
    after: 'Smart Attention Prioritization surfaces critical anomalies first, enabling true exception-based regulatory governance.',
  },
  {
    aspect: 'Audit Trail & Transparency',
    before: 'Scattered paper notes, unlogged portal views, and difficulty tracing when a deficiency was first identified.',
    after: 'Cryptographically timestamped, immutable audit ledger tracking every automated extraction and authorized officer decision.',
  },
];

export const ImpactView: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Regulatory Transformation
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Regulatory Intelligence Benchmark</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Before vs After PRAMAAN: Scrutiny Impact Assessment
          </h1>
          <p className="text-xs text-slate-500">
            How evidence-linked regulatory intelligence transforms repetitive scrutiny into high-leverage decision support
          </p>
        </div>
      </div>

      {/* Regulatory Impact Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Extraction Accuracy</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">98.2%</span>
          <span className="text-[10px] text-emerald-600 block font-mono">Field Recognition</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Avg Scrutiny Time</span>
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">4.2 min</span>
          <span className="text-[10px] text-slate-500 block font-mono">Per Institutional Dossier</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Discrepancy Catch</span>
          <span className="text-xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums">99.4%</span>
          <span className="text-[10px] text-rose-600 block font-mono">Accuracy Target</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Manual Checks Avoided</span>
          <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">76%</span>
          <span className="text-[10px] text-emerald-600 block font-mono">On Clean Documents</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Alert Generation</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">&lt; 15 sec</span>
          <span className="text-[10px] text-slate-500 block font-mono">Real-Time Ingestion</span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Audit Coverage</span>
          <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">100%</span>
          <span className="text-[10px] text-emerald-600 block font-mono">Non-Repudiation</span>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Operational Workflow Transformation
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Traditional AICTE Scrutiny vs PRAMAAN Verification Architecture
          </span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
          {COMPARISONS.map((row, idx) => (
            <div
              key={idx}
              className="p-4 grid grid-cols-1 md:grid-cols-5 gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
            >
              <div className="md:col-span-1 font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                <span>{row.aspect}</span>
              </div>

              {/* Before */}
              <div className="md:col-span-2 p-3 rounded-lg bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-1">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-rose-700 dark:text-rose-400 font-mono">
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>TRADITIONAL MANUAL PROCESS</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                  {row.before}
                </p>
              </div>

              {/* With PRAMAAN */}
              <div className="md:col-span-2 p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-1">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WITH PRAMAAN</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed text-[11px]">
                  {row.after}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
