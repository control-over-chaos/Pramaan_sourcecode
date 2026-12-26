import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  PieChart,
  Users,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AnalyticsView: React.FC = () => {
  const { applications } = useApp();

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Scrutiny Performance Intelligence
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Synthetic Batch Analytics</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            AICTE Regulatory Processing Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Efficiency metrics, deficiency prevalence, preliminary scrutiny velocity, and target operational parameters
          </p>
        </div>

        <div className="text-xs font-mono text-slate-500">
          Sample Batch: <strong className="text-slate-900 dark:text-white">12 Institutions</strong>
        </div>
      </div>

      {/* Regulatory Intelligence Benchmarks */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Extraction Accuracy</span>
          <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">98.2%</span>
          <span className="text-[10px] text-emerald-600 block mt-1 font-mono">Statutory Benchmark Target</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Scrutiny Cycle Time</span>
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">4.2 min</span>
          <span className="text-[10px] text-slate-500 block mt-1 font-mono">Down from 180 min manual</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Verification Success</span>
          <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">81.1%</span>
          <span className="text-[10px] text-emerald-600 block mt-1 font-mono">Via Trusted Sources</span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Discrepancy Catch Rate</span>
          <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums">99.4%</span>
          <span className="text-[10px] text-rose-600 block mt-1 font-mono">Zero Silent Failures</span>
        </div>
      </div>

      {/* Analytics Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Document Categories Causing Most Verification Failures */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            Document Categories with Highest Scrutiny Flags
          </h3>
          <div className="space-y-2 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-slate-300">Fire Safety Certificate (NOC Lapsed)</span>
                <span className="font-mono font-bold text-rose-600">38% of rejections</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-2 rounded-full" style={{ width: '38%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-slate-300">Building Safety & Structural NOC</span>
                <span className="font-mono font-bold text-amber-600">26% of flags</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '26%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-slate-300">Faculty Cadre Ratio & Dual Affiliations</span>
                <span className="font-mono font-bold text-blue-600">21% of flags</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '21%' }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="font-medium text-slate-700 dark:text-slate-300">Land Title Perpetuity & Mortgages</span>
                <span className="font-mono font-bold text-slate-600">15% of flags</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-500 h-2 rounded-full" style={{ width: '15%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* State-Wise Scrutiny Velocity */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
            State-Wise Scrutiny Velocity & Clean Dossier Rate
          </h3>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-800">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Uttar Pradesh (Northern Region)</span>
                <span className="text-[10px] text-slate-400 block font-mono">Avg Scrutiny: 3.8 min · Clean rate: 92%</span>
              </div>
              <span className="text-xs font-bold font-mono text-emerald-600">98/100 Score</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-800">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Maharashtra (Western Region)</span>
                <span className="text-[10px] text-slate-400 block font-mono">Avg Scrutiny: 4.1 min · Clean rate: 84%</span>
              </div>
              <span className="text-xs font-bold font-mono text-blue-600">84/100 Score</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-800">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Karnataka (South-West Region)</span>
                <span className="text-[10px] text-slate-400 block font-mono">Avg Scrutiny: 5.2 min · EVC rate: 25%</span>
              </div>
              <span className="text-xs font-bold font-mono text-amber-600">76/100 Score</span>
            </div>

            <div className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-800">
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Delhi NCR (North-West Region)</span>
                <span className="text-[10px] text-slate-400 block font-mono">Avg Scrutiny: 4.6 min · Fire flags: 30%</span>
              </div>
              <span className="text-xs font-bold font-mono text-rose-600">78/100 Score</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
