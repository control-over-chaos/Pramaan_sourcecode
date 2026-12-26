import React, { useState } from 'react';
import {
  AlertOctagon,
  Copy,
  QrCode,
  FileSearch,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Search,
  ExternalLink,
  Shield,
  FileCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AnomalyFinding } from '../types';

export const AnomalyForensicsView: React.FC = () => {
  const { anomalies, resolveAnomaly } = useApp();
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedAnomaly, setSelectedAnomaly] = useState<AnomalyFinding>(anomalies[0]);
  const [resolvedToast, setResolvedToast] = useState(false);

  const filteredAnomalies = anomalies.filter((a) => {
    if (filterType !== 'all' && a.anomalyType !== filterType) return false;
    return true;
  });

  const handleResolve = (id: string) => {
    resolveAnomaly(id);
    setResolvedToast(true);
    setTimeout(() => setResolvedToast(false), 2500);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold border border-amber-200 dark:border-amber-800">
              Document Forensics Lab
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Cross-Application Perceptual Hash & QR Discrepancy</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            AI Document Forensics & Anomaly Detection
          </h1>
          <p className="text-xs text-slate-500">
            Advisory forensic indicators: QR response mismatches, multi-dossier document hash duplicates, and typographical compression anomalies
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono">
          Active Flags: <strong className="text-amber-600 font-bold">{anomalies.filter((a) => a.status === 'Active').length}</strong>
        </div>
      </div>

      {/* Non-Accusatory Language Governance Principle */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Shield className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Statutory Non-Accusatory Standard: </strong>
          PRAMAAN strictly prohibits declaring any document "Fraudulent", "Forged", or "Fake". All detections represent preliminary advisory indicators (e.g., "Potential anomaly detected", "Verification required", "Cross-document discrepancy"). Authorized AICTE officials perform human inquiry and review.
        </div>
      </div>

      {resolvedToast && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Officer observation recorded. Anomaly marked as evaluated.</span>
        </div>
      )}

      {/* Main Grid: Evidence Cards & Deep Evidence Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Anomaly List */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Detected Anomaly Dossiers ({filteredAnomalies.length})
          </h3>
          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredAnomalies.map((anom) => (
              <div
                key={anom.id}
                onClick={() => setSelectedAnomaly(anom)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer text-xs space-y-2 ${
                  selectedAnomaly.id === anom.id
                    ? 'bg-white dark:bg-slate-900 border-blue-500 ring-1 ring-blue-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                    {anom.applicationId}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
                      anom.status === 'Active'
                        ? 'bg-amber-50 text-amber-700 border-amber-300'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    }`}
                  >
                    {anom.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {anom.anomalyType}
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {anom.institutionName} · {anom.documentCategory}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1 border-t border-slate-100 dark:border-slate-800">
                  <span>Confidence: {anom.confidence}%</span>
                  <span>Ref: {anom.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Deep Evidence Viewer */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xs space-y-4">
          {/* Card Header with Separated Confidence vs Priority */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase text-amber-600 dark:text-amber-400 font-bold">
                  Ref: {selectedAnomaly.id} · AICTE Scrutiny Dossier
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-[10px] font-mono text-slate-500">
                  {selectedAnomaly.documentCategory}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {selectedAnomaly.anomalyType}
              </h3>
              <p className="text-xs text-slate-500">
                Application: <strong className="text-slate-800 dark:text-slate-200 font-mono">{selectedAnomaly.applicationId}</strong> ({selectedAnomaly.institutionName})
              </p>
            </div>

            {/* Separated Extraction Confidence vs Attention Priority */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right">
                <span className="text-[9px] uppercase font-mono text-slate-400 block">AI Confidence</span>
                <span className="text-xs font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  {selectedAnomaly.confidence}%
                </span>
              </div>
              <div className="text-right">
                <span className="text-[9px] uppercase font-mono text-slate-400 block">Attention Priority</span>
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800 uppercase">
                  High Priority
                </span>
              </div>
            </div>
          </div>

          {/* 5-Step Evidence Chain Pipeline */}
          <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1.5">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
              Evidence Verification Chain:
            </span>
            <div className="flex items-center text-xs overflow-x-auto gap-1 text-[11px]">
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono font-medium shrink-0">
                1. Ingestion & OCR ✓
              </span>
              <span className="text-slate-400">→</span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-mono font-medium shrink-0">
                2. Key Entity Parsing ✓
              </span>
              <span className="text-slate-400">→</span>
              <span className="px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono font-medium shrink-0">
                3. Authority / Hash Cross-Check ✓
              </span>
              <span className="text-slate-400">→</span>
              <span className="px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-mono font-bold shrink-0">
                4. Discrepancy Flagged ●
              </span>
              <span className="text-slate-400">→</span>
              <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono font-medium shrink-0">
                5. Officer Scrutiny (Active)
              </span>
            </div>
          </div>

          {/* Section 1: What was detected */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
              1. What Was Detected (Observation)
            </span>
            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              "{selectedAnomaly.reason}"
            </div>
          </div>

          {/* Section 2: Side-by-Side Inconsistency Values (Evidence) */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
              2. Evidentiary Comparison (Submitted vs Source of Truth)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase font-mono text-slate-500 block">
                  Submitted Document Printed OCR String
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white font-mono mt-1 block">
                  {selectedAnomaly.submittedValue}
                </span>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                  Extracted from bounding box via OCR layer
                </span>
              </div>

              <div className="p-3.5 bg-blue-50/70 dark:bg-blue-950/40 rounded-lg border border-blue-200 dark:border-blue-800">
                <span className="text-[10px] uppercase font-mono text-blue-700 dark:text-blue-300 block">
                  Counter-Verification Authority Record / Cryptographic QR Payload
                </span>
                <span className="text-sm font-bold text-blue-900 dark:text-blue-100 font-mono mt-1 block">
                  {selectedAnomaly.expectedOrCounterValue}
                </span>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono mt-1 block">
                  Verified via state portal API / SHA-256 payload
                </span>
              </div>
            </div>
          </div>

          {/* Section 3: Why it matters (Statutory Rule Impact) */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
              3. Regulatory Significance (AICTE Approval Process Norms)
            </span>
            <div className="p-3 rounded-lg bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              Under Approval Process Handbook Chapter 2, all structural stability certificates and safety NOCs must reconcile unconditionally with state municipal registers. Any cryptographic discrepancy or perceptual duplicate hash triggers mandatory human officer inquiry.
            </div>
          </div>

          {/* Section 4: Expandable "Why Was This Flagged?" Drawer */}
          <details className="border border-slate-200 dark:border-slate-800 rounded-lg text-xs overflow-hidden group">
            <summary className="p-3 bg-slate-50 dark:bg-slate-800/60 font-semibold text-slate-800 dark:text-slate-200 cursor-pointer flex items-center justify-between">
              <span>Why Was This Flagged? (Decision Tree & Rules)</span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono">
                Click to expand
              </span>
            </summary>
            <div className="p-4 space-y-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              <div><strong>Condition Checked:</strong> QR Code payload string comparison against OCR recognized certificate serial number.</div>
              <div><strong>Trigger Threshold:</strong> String edit distance &gt; 0 or payload domain mismatch against approved state authority endpoint.</div>
              <div><strong>System Decision:</strong> Advisory indicator raised for human inquiry. Automated approval barred until resolved by authorized officer.</div>
            </div>
          </details>

          {/* Section 5: Recommended Action & Officer Controls */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div>
              <strong className="text-slate-900 dark:text-white">Recommended Action for Scrutiny Officer: </strong>
              <span className="text-slate-600 dark:text-slate-300">{selectedAnomaly.recommendation}</span>
            </div>

            {selectedAnomaly.status === 'Active' ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <span className="text-[11px] text-slate-500">
                  Officer action updates audit log with formal justification
                </span>
                <button
                  onClick={() => handleResolve(selectedAnomaly.id)}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  Mark Evaluated & Record Regulatory Observation
                </button>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Evaluated by Scrutiny Officer Dr. Rajeshwar Pant on 23 Oct 2026.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
