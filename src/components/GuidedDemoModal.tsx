import React, { useState } from 'react';
import {
  X,
  Play,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Database,
  Search,
  Scan,
  UserCheck,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface StepDetail {
  number: number;
  title: string;
  category: string;
  summary: string;
  technicalMechanism: string;
  evidence: string;
  targetView: string;
  outcomeType: 'info' | 'warning' | 'alert' | 'success';
}

const DEMO_STEPS: StepDetail[] = [
  {
    number: 1,
    title: 'Application Received & Ingestion',
    category: 'Ingestion Layer',
    summary: 'Aryabhatta Institute of Technology submits Extension of Approval (EoA) proposal for AY 2026-27.',
    technicalMechanism: 'PRAMAAN Integration Gateway receives application dossier payload, registers immutable ingestion event in audit ledger, and assigns unique tracking token APP-2026-1042.',
    evidence: 'Dossier Payload: 11 PDF statutory instruments, institutional self-disclosure form, and campus geotag coordinates.',
    targetView: 'applications',
    outcomeType: 'info',
  },
  {
    number: 2,
    title: 'Document Classification & Docket Mapping',
    category: 'Document Classifier',
    summary: '12 standard AICTE statutory document slots mapped against institutional uploads.',
    technicalMechanism: 'Multi-modal document classifier analyzes document topology, municipal letterhead seals, and semantic keywords to categorize uploads into AICTE statutory taxonomy.',
    evidence: 'Categories identified: Fire Safety Certificate, Building Stability, Land Deed, Affiliation Letter, Faculty Roster, NBA Certificate.',
    targetView: 'document-intelligence',
    outcomeType: 'info',
  },
  {
    number: 3,
    title: 'Intelligent OCR & Field Extraction',
    category: 'Extraction Engine',
    summary: 'High-precision OCR extracts 58 structured fields with confidence scores.',
    technicalMechanism: 'Layout-aware extraction isolates key statutory identifiers: Certificate numbers, issuing authorities, sanction dates, expiration limits, student intakes, and registered plot areas.',
    evidence: 'Certificate Number FSC/DL/2026/48291 extracted with 98.4% confidence; Delhi Fire Service recognized as issuing authority.',
    targetView: 'document-intelligence',
    outcomeType: 'info',
  },
  {
    number: 4,
    title: 'Statutory Completeness Validation',
    category: 'Checklist Verification',
    summary: '11 out of 12 mandatory statutory documents confirmed present in submission dossier.',
    technicalMechanism: 'Automated completeness validator compares extracted docket against configured EoA requirements checklist.',
    evidence: 'Infrastructure Certificate remains in pending verification state awaiting architect Council of Architecture (CoA) verification.',
    targetView: 'overview',
    outcomeType: 'info',
  },
  {
    number: 5,
    title: 'Expired Certificate Detection',
    category: 'Regulatory Rules',
    summary: 'Fire Safety Certificate expired prior to application submission date.',
    technicalMechanism: 'Date validation rule compares extracted expiry date (11 March 2026) against application timestamp (21 Oct 2026). Flagged as expired statutory instrument.',
    evidence: 'Document: Delhi_Fire_Service_NOC_2026.pdf. Status: EXPIRED. AI Observation: "Lapsed 7 months prior to submission."',
    targetView: 'compliance-engine',
    outcomeType: 'alert',
  },
  {
    number: 6,
    title: 'Historical Master Record Comparison',
    category: 'Cross-Verification',
    summary: 'Approved intake mismatch detected between current application and AICTE master.',
    technicalMechanism: 'Cross-record comparison queries AICTE 2024-25 and 2025-26 approval archives. Found approved intake of 60 seats vs 120 claimed in current application without attached enhancement clearance order.',
    evidence: 'Application: 120 seats | Historic AICTE Master: 60 seats | Result: MISMATCH DETECTED (High Severity).',
    targetView: 'applications',
    outcomeType: 'alert',
  },
  {
    number: 7,
    title: 'Trusted-Source Gateway Verification',
    category: 'Trusted Sources',
    summary: '8 statutory documents verified against official repositories and authority APIs.',
    technicalMechanism: 'Federated API connector queries DigiLocker government repository, Delhi Development Authority land registry, and GGSIPU affiliation portal.',
    evidence: 'Land Deed: 5.2 Acres Perpetual Lease VERIFIED via DigiLocker. NBA Accreditation Tier-II VERIFIED via National Academic Depository.',
    targetView: 'verification-hub',
    outcomeType: 'success',
  },
  {
    number: 8,
    title: 'Cryptographic QR Code Forensics',
    category: 'Anomaly Detection',
    summary: 'Identifier discrepancy detected between document OCR text and embedded QR code payload.',
    technicalMechanism: 'Document forensics module extracts high-density 2D QR barcode, performs cryptographic verification, and detects mismatch in certificate serial.',
    evidence: 'Document Text: BSC-2026-9821 vs QR Response: BSC-2026-9281. Recommendation: Manual review required (Non-accusatory advisory).',
    targetView: 'ai-findings',
    outcomeType: 'warning',
  },
  {
    number: 9,
    title: 'Infrastructure Visual Intelligence',
    category: 'Infrastructure Assessment',
    summary: 'Visual evidence insufficient to independently verify claimed 60 computer workstations.',
    technicalMechanism: 'Computer vision spatial analyzer inspects submitted laboratory photographs. Flags that only 22-26 workstations are visible in submitted angles.',
    evidence: 'Claim: 60 Systems | Evidence: 4 photographs | Status: ADDITIONAL EVIDENCE RECOMMENDED / Physical Inspection Recommended.',
    targetView: 'infrastructure',
    outcomeType: 'warning',
  },
  {
    number: 10,
    title: 'Regulatory Rule Engine Execution',
    category: 'Rules Engine',
    summary: 'All 7 configured AICTE approval process requirements evaluated in parallel.',
    technicalMechanism: 'Rule engine compiles Pass/Fail/Review matrix based on documentary evidence and historical cross-validation.',
    evidence: 'Outcomes: 3 PASS, 2 FAIL (Fire NOC & Intake Mismatch), 2 REVIEW (Building Safety QR & Lab Evidence).',
    targetView: 'compliance-engine',
    outcomeType: 'info',
  },
  {
    number: 11,
    title: 'Explainable Scrutiny Dossier Generated',
    category: 'Explainable AI',
    summary: 'Full transparent evidence-linked dossier generated for AICTE Scrutiny Officers.',
    technicalMechanism: 'Every single AI finding is paired with exact document citation, raw values, rule reference, and human officer action options.',
    evidence: 'Human Review Required banner rendered with clear statutory advisory disclaimer.',
    targetView: 'ai-findings',
    outcomeType: 'info',
  },
  {
    number: 12,
    title: 'Human Officer Decision Support',
    category: 'Human Governance',
    summary: 'AI analysis complete. Application queued for authorized AICTE officer review.',
    technicalMechanism: 'AICTE Scrutiny Officer Dr. Rajeshwar Pant reviews findings, accepts intake mismatch, issues formal deficiency notice to institution, and recommends Expert Visit Committee (EVC).',
    evidence: 'Final regulatory decision remains strictly with authorized AICTE officials. Zero automated rejections.',
    targetView: 'overview',
    outcomeType: 'success',
  },
];

export const GuidedDemoModal: React.FC = () => {
  const { isDemoActive, setIsDemoActive, setCurrentView, setSelectedApplicationId } = useApp();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isDemoActive) return null;

  const currentStep = DEMO_STEPS[currentStepIndex];

  const handleApplyAndNavigate = () => {
    setSelectedApplicationId('APP-2026-1042');
    setCurrentView(currentStep.targetView);
    setIsDemoActive(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
        {/* Modal Header */}
        <div className="bg-slate-900 px-6 py-4 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <Play className="w-4 h-4 text-amber-400 fill-current" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm tracking-tight font-display">
                  PRAMAAN Verification Workflow Sequence
                </span>
                <span className="text-[10px] font-mono uppercase bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
                  Step {currentStep.number} of 12
                </span>
              </div>
              <p className="text-xs text-slate-400">
                End-to-End Scrutiny Journey: Aryabhatta Institute of Technology (EoA 2026-27)
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsDemoActive(false)}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-slate-100 dark:bg-slate-800/80 px-6 py-2 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between overflow-x-auto gap-1">
          {DEMO_STEPS.map((s, idx) => (
            <button
              key={s.number}
              onClick={() => setCurrentStepIndex(idx)}
              className={`h-7 px-2.5 rounded text-xs font-mono transition-colors flex items-center gap-1 shrink-0 ${
                idx === currentStepIndex
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : idx < currentStepIndex
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-white dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 border border-slate-200 dark:border-slate-700'
              }`}
            >
              <span>{s.number}</span>
              {idx < currentStepIndex && <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />}
            </button>
          ))}
        </div>

        {/* Step Content Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Step Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{currentStep.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-500">Step {currentStep.number}</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">
                {currentStep.title}
              </h3>
            </div>

            {/* Outcome Tag */}
            <div className="shrink-0">
              {currentStep.outcomeType === 'alert' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Regulatory Discrepancy</span>
                </div>
              )}
              {currentStep.outcomeType === 'warning' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Attention Required</span>
                </div>
              )}
              {currentStep.outcomeType === 'success' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Authenticated / Verified</span>
                </div>
              )}
              {currentStep.outcomeType === 'info' && (
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Automated Pipeline</span>
                </div>
              )}
            </div>
          </div>

          {/* Primary Summary Box */}
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {currentStep.summary}
            </p>
          </div>

          {/* Technical Mechanism & Real Architecture */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              How PRAMAAN Executes This Stage:
            </span>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-950 p-3 rounded-md border border-slate-200 dark:border-slate-800/80">
              {currentStep.technicalMechanism}
            </p>
          </div>

          {/* Concrete Evidence Card */}
          <div className="space-y-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Dossier Evidence & Verification Payload:
            </span>
            <div className="text-xs font-mono bg-slate-900 text-slate-200 p-3.5 rounded-lg border border-slate-800 overflow-x-auto leading-relaxed">
              {currentStep.evidence}
            </div>
          </div>

          {/* Statutory Principle Note */}
          <div className="text-[11px] text-slate-500 border-l-2 border-blue-500 pl-3 italic">
            Core Regulatory Principle: AI findings are advisory inputs. The final approval/rejection decision remains solely with authorized AICTE officers.
          </div>
        </div>

        {/* Modal Navigation Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/80 px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              disabled={currentStepIndex === 0}
              onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-300 dark:border-slate-700 transition-colors ${
                currentStepIndex === 0
                  ? 'opacity-40 cursor-not-allowed text-slate-400'
                  : 'hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <button
              disabled={currentStepIndex === DEMO_STEPS.length - 1}
              onClick={() => setCurrentStepIndex((prev) => Math.min(DEMO_STEPS.length - 1, prev + 1))}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-300 dark:border-slate-700 transition-colors ${
                currentStepIndex === DEMO_STEPS.length - 1
                  ? 'opacity-40 cursor-not-allowed text-slate-400'
                  : 'hover:bg-white dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer'
              }`}
            >
              <span>Next Step</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleApplyAndNavigate}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <span>Inspect in Live Platform</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
