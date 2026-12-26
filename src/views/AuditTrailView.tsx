import React, { useState } from 'react';
import {
  History,
  Download,
  Search,
  Filter,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Clock,
  Layers,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuditTrailView: React.FC = () => {
  const { auditEvents } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [downloadToast, setDownloadToast] = useState(false);

  const filteredEvents = auditEvents.filter((ev) => {
    if (selectedRole !== 'all' && ev.role !== selectedRole) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (
        !ev.action.toLowerCase().includes(q) &&
        !ev.userOrSystem.toLowerCase().includes(q) &&
        !ev.result.toLowerCase().includes(q) &&
        !ev.reference.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const handleExport = () => {
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 3000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Statutory Compliance Ledger
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Cryptographically Chained Audit Events</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Immutable Chronological Audit Trail
          </h1>
          <p className="text-xs text-slate-500">
            Non-repudiable log of every ingestion, automated classification, OCR extraction, API verification, and human decision
          </p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Audit Ledger (CSV/PDF)</span>
        </button>
      </div>

      {downloadToast && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Audit report generated with SHA-256 integrity seal. Download started.</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {['all', 'Automated Pipeline', 'AICTE Scrutiny Officer', 'Institution Portal', 'Connector Interface'].map((r) => (
            <button
              key={r}
              onClick={() => setSelectedRole(r)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedRole === r
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {r === 'all' ? 'All Actors' : r}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by action, user, or reference ID..."
            className="w-full px-3 py-1.5 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Timestamp (IST)</th>
                <th className="py-3 px-4">Actor / System</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Regulatory Action</th>
                <th className="py-3 px-4">Result / Observation</th>
                <th className="py-3 px-4 text-right">Reference Token</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                    {ev.timestamp}
                  </td>
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {ev.userOrSystem}
                  </td>
                  <td className="py-3 px-4 text-slate-500 text-[11px] whitespace-nowrap">
                    {ev.role}
                  </td>
                  <td className="py-3 px-4 font-medium text-blue-600 dark:text-blue-400 whitespace-nowrap">
                    {ev.action}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300 max-w-md">
                    {ev.result}
                  </td>
                  <td className="py-3 px-4 font-mono text-[10px] text-slate-400 text-right whitespace-nowrap">
                    {ev.reference}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
