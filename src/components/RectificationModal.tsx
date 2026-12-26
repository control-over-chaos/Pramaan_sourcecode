import React, { useState } from 'react';
import {
  X,
  FileText,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Send,
  Building2,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RectificationModal: React.FC = () => {
  const {
    isRectificationOpen,
    setIsRectificationOpen,
    rectifications,
    submitRectification,
    selectedApplication,
  } = useApp();

  const [selectedNoticeId, setSelectedNoticeId] = useState(rectifications[0]?.id || '');
  const [replacementDocName, setReplacementDocName] = useState('Renewal_Fire_NOC_AY2026_27.pdf');
  const [explanation, setExplanation] = useState(
    'The renewed Fire Safety Certificate was issued on 15 March 2026 by Delhi Fire Service Headquarters. We attach the verified certificate along with the departmental inspection report.'
  );
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isRectificationOpen) return null;

  const activeNotice = rectifications.find((r) => r.id === selectedNoticeId) || rectifications[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitRectification(activeNotice.id, replacementDocName, explanation);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsRectificationOpen(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-xl w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-600/30 border border-rose-500/40 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm font-display">Institutional Rectification Portal</span>
                <span className="text-[10px] font-mono uppercase bg-rose-950 text-rose-300 px-1.5 py-0.5 rounded border border-rose-800/60">
                  Deficiency Response
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Submit compliance evidence for {selectedApplication.id} ({selectedApplication.institutionName})
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsRectificationOpen(false)}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        {isSuccess ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Rectification Submitted Successfully
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              The replacement document has been registered in the immutable audit ledger. PRAMAAN has initiated automated re-validation for the Scrutiny Officer.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto max-h-[75vh]">
            {/* Notice Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Select Active Deficiency Notice:
              </label>
              <div className="space-y-2">
                {rectifications.map((n) => (
                  <button
                    type="button"
                    key={n.id}
                    onClick={() => setSelectedNoticeId(n.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all cursor-pointer ${
                      selectedNoticeId === n.id
                        ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-400 ring-1 ring-rose-400'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {n.issueTitle}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{n.dateIssued}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                      {n.issueDescription}
                    </p>
                    <div className="mt-2 text-[10px] font-semibold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                      Required: {n.requiredAction}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Document Upload Simulator */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Upload Replacement / Clarification Document:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={replacementDocName}
                  onChange={(e) => setReplacementDocName(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g. Renewed_Fire_NOC_2026.pdf"
                  required
                />
                <button
                  type="button"
                  className="px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 shrink-0"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Browse</span>
                </button>
              </div>
              <span className="text-[10px] text-slate-400 font-mono block">
                Uploaded document will be re-analyzed via OCR and Issuing Authority API connector.
              </span>
            </div>

            {/* Institutional Explanation */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                Official Institutional Clarification:
              </label>
              <textarea
                rows={3}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 leading-relaxed"
                placeholder="Provide statutory explanation for AICTE scrutiny officers..."
                required
              />
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-between border-t border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-500">
                Action triggers automated revalidation pipeline
              </span>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Submit & Rerun Verification</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
