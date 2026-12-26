import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Shield,
  Layers,
  Sparkles,
  FileCheck,
  Check,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ComplianceRule } from '../types';

export const ComplianceEngineView: React.FC = () => {
  const { complianceRules, addCustomRule } = useApp();

  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [newRuleName, setNewRuleName] = useState('');
  const [newCategory, setNewCategory] = useState('Extension of Approval (EoA)');
  const [newDoc, setNewDoc] = useState('Fire Safety Certificate');
  const [newCondition, setNewCondition] = useState('Expiry Date > Current Academic Session');
  const [newValidationType, setNewValidationType] = useState<'Automated' | 'Hybrid' | 'Manual Inspection'>('Automated');
  const [newSeverity, setNewSeverity] = useState<'Critical' | 'High' | 'Medium' | 'Low'>('High');
  const [newReviewCondition, setNewReviewCondition] = useState('Flag if expired or valid for less than 90 days');
  const [successToast, setSuccessToast] = useState(false);

  const handleSubmitRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;

    addCustomRule({
      ruleName: newRuleName,
      applicationCategory: newCategory,
      documentRequired: newDoc,
      condition: newCondition,
      validationType: newValidationType,
      severity: newSeverity,
      effectiveFrom: '01 Nov 2026',
      effectiveUntil: '31 Oct 2027',
      autoCheck: true,
      manualReviewCondition: newReviewCondition,
      submittedEvidence: 'Awaiting dossier evaluation against newly configured criteria',
      expectedCondition: newCondition,
    });

    setIsBuilderOpen(false);
    setNewRuleName('');
    setSuccessToast(true);
    setTimeout(() => setSuccessToast(false), 3000);
  };

  return (
    <div className="space-y-5">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Regulatory Intelligence Engine
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">AICTE Approval Process Handbook Rules</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Configurable Regulatory Rules & Rule Builder
          </h1>
          <p className="text-xs text-slate-500">
            Translates dynamic AICTE policy mandates into machine-executable validation pipelines without code changes
          </p>
        </div>

        <button
          onClick={() => setIsBuilderOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Configure New Regulatory Rule</span>
        </button>
      </div>

      {/* Illustrative Requirement Disclaimer Banner */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Statutory Rule Governance: </strong>
          Requirements listed below represent operational Approval Process Handbook norm specifications. Authorized AICTE administrators can add, calibrate, or deprecate approval rules dynamically across academic cycles.
        </div>
      </div>

      {successToast && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>New regulatory rule configured and registered in live compliance engine.</span>
        </div>
      )}

      {/* Rules Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Active Approval Process Rule Set ({complianceRules.length} Configured Rules)
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            Rule Engine v2.6-Live
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Rule ID & Name</th>
                <th className="py-3 px-4">Application Category</th>
                <th className="py-3 px-4">Document Required</th>
                <th className="py-3 px-4">Condition & Logic</th>
                <th className="py-3 px-4">Execution Type</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4">Live Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {complianceRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white max-w-xs">
                    <span className="font-mono text-[10px] text-blue-600 dark:text-blue-400 block">
                      {rule.id} {rule.isCustom && '(Custom Admin Rule)'}
                    </span>
                    {rule.ruleName}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {rule.applicationCategory}
                  </td>
                  <td className="py-3 px-4 text-slate-800 dark:text-slate-200 font-mono text-[11px]">
                    {rule.documentRequired}
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-xs">
                    {rule.condition}
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                    {rule.validationType}
                  </td>
                  <td className="py-3 px-4 font-mono font-bold">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded border ${
                        rule.severity === 'Critical'
                          ? 'bg-rose-50 text-rose-700 border-rose-300'
                          : rule.severity === 'High'
                          ? 'bg-amber-50 text-amber-700 border-amber-300'
                          : 'bg-blue-50 text-blue-700 border-blue-300'
                      }`}
                    >
                      {rule.severity}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded border ${
                        rule.status === 'PASS'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : rule.status === 'FAIL'
                          ? 'bg-rose-50 text-rose-700 border-rose-300'
                          : 'bg-amber-50 text-amber-700 border-amber-300'
                      }`}
                    >
                      {rule.status || 'ACTIVE'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Configurable Rule Builder Modal */}
      {isBuilderOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-xl w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
            <div className="bg-slate-900 px-6 py-4 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-blue-400" />
                <span className="font-bold text-sm font-display">Configure AICTE Regulatory Rule</span>
              </div>
              <button
                onClick={() => setIsBuilderOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitRule} className="p-6 space-y-4 overflow-y-auto max-h-[75vh] text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Rule Name:
                </label>
                <input
                  type="text"
                  value={newRuleName}
                  onChange={(e) => setNewRuleName(e.target.value)}
                  placeholder="e.g. Mandatory Green Energy & Rooftop Solar Compliance"
                  className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                    Application Category:
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Extension of Approval (EoA)">Extension of Approval (EoA)</option>
                    <option value="New Institution">New Institution</option>
                    <option value="Intake Enhancement">Intake Enhancement</option>
                    <option value="Course Addition">Course Addition</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                    Document Required:
                  </label>
                  <select
                    value={newDoc}
                    onChange={(e) => setNewDoc(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Fire Safety Certificate">Fire Safety Certificate</option>
                    <option value="Building Safety Certificate">Building Safety Certificate</option>
                    <option value="Land Document">Land Document</option>
                    <option value="Faculty Document">Faculty Document</option>
                    <option value="Infrastructure Certificate">Infrastructure Certificate</option>
                    <option value="Affidavit">Affidavit</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                    Validation Execution:
                  </label>
                  <select
                    value={newValidationType}
                    onChange={(e) => setNewValidationType(e.target.value as any)}
                    className="w-full px-2.5 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Automated">Automated (Deterministic)</option>
                    <option value="Hybrid">Hybrid (AI Advisory + Officer)</option>
                    <option value="Manual Inspection">Manual Inspection Required</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                    Severity:
                  </label>
                  <select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as any)}
                    className="w-full px-2.5 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Critical">Critical (Non-negotiable)</option>
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low / Advisory</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Validation Condition / Logic Expression:
                </label>
                <input
                  type="text"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  placeholder="e.g. Expiry Date > Application Date"
                  className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Manual Review Trigger Condition:
                </label>
                <input
                  type="text"
                  value={newReviewCondition}
                  onChange={(e) => setNewReviewCondition(e.target.value)}
                  placeholder="e.g. Flag if solar capacity is less than 50 kW or certificate is missing"
                  className="w-full px-3 py-2 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsBuilderOpen(false)}
                  className="px-3 py-1.5 rounded text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm cursor-pointer"
                >
                  Save & Activate Rule in Engine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
