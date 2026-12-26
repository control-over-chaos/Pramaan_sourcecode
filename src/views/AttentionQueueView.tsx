import React, { useState } from 'react';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  Filter,
  Search,
  ArrowRight,
  ShieldAlert,
  Building,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AttentionPriority } from '../types';

export const AttentionQueueView: React.FC = () => {
  const { applications, setSelectedApplicationId, setCurrentView } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = applications.filter((app) => {
    if (selectedLevel !== 'all' && app.attentionLevel !== selectedLevel) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!app.institutionName.toLowerCase().includes(q) && !app.id.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  const handleInspect = (id: string) => {
    setSelectedApplicationId(id);
    setCurrentView('application-detail');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800">
              Triage & Exception Queue
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Evidence-Backed Risk Prioritization</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Smart Attention Prioritization Queue
          </h1>
          <p className="text-xs text-slate-500">
            Triaged queue based on explainable statutory risk factors, missing mandates, expired NOCs, and cross-record gaps
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            {filtered.length} Applications Queued
          </span>
        </div>
      </div>

      {/* Explanatory Banner: Why No Simplistic Fraud Score */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Explainable Attention Priority Architecture: </strong>
          PRAMAAN deliberately avoids assigning an arbitrary "fraud score". Instead, applications are grouped into transparent, auditable priority tiers (CRITICAL REVIEW, HIGH, MEDIUM, LOW) calculated directly from tangible statutory factors: expired certificates, intake discrepancies, source mismatches, and infrastructure deficits.
        </div>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {['all', 'CRITICAL REVIEW', 'HIGH', 'MEDIUM', 'LOW'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedLevel === lvl
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {lvl === 'all' ? 'All Tiers' : lvl}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ID or Institution..."
            className="w-full px-3 py-1.5 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Queue Cards */}
      <div className="space-y-3">
        {filtered.map((app) => (
          <div
            key={app.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs hover:border-slate-300 transition-colors space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-sm text-blue-600 dark:text-blue-400">
                  {app.id}
                </span>
                <span className="text-slate-400">·</span>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                  {app.institutionName}
                </h3>
                <span className="text-xs text-slate-400 font-mono hidden md:inline">
                  (AICTE ID: {app.aicteId})
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border uppercase ${
                    app.attentionLevel === 'CRITICAL REVIEW'
                      ? 'bg-rose-50 text-rose-700 border-rose-300'
                      : app.attentionLevel === 'HIGH'
                      ? 'bg-amber-50 text-amber-700 border-amber-300'
                      : 'bg-blue-50 text-blue-700 border-blue-300'
                  }`}
                >
                  {app.attentionLevel}
                </span>

                <button
                  onClick={() => handleInspect(app.id)}
                  className="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-700 dark:text-slate-200 rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
                >
                  <span>Review Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Why This Priority Was Assigned */}
            <div className="space-y-1.5 text-xs">
              <span className="text-[10px] uppercase font-mono font-semibold text-slate-400 block">
                Explainable Risk Factors Triggering Attention Level:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {app.attentionReasons.map((reason, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 flex items-start gap-2"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span className="leading-tight">{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 font-mono">
              <div className="flex items-center gap-4">
                <span>Category: {app.category}</span>
                <span>State: {app.state}</span>
                <span>Officer: {app.assignedOfficer}</span>
              </div>
              <div className="flex items-center gap-3">
                <span>Compliance: {app.complianceScore}/100</span>
                <span>Docs: {app.documentsSubmittedCount}/{app.documentsRequiredCount}</span>
                {app.inspectionRecommended && (
                  <span className="text-amber-600 font-semibold">EVC Inspection Suggested</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
