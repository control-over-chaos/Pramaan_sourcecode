import React, { useState } from 'react';
import {
  Box,
  Camera,
  Layers,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Search,
  Maximize2,
  Building2,
  Shield,
  Info,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InfrastructureView: React.FC = () => {
  const { infrastructure, selectedApplication } = useApp();
  const [selectedFacility, setSelectedFacility] = useState(infrastructure[0]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Campus Evidence Assessment
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Spatial Layout & Laboratory Visuals</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Infrastructure Intelligence & Visual Evidence
          </h1>
          <p className="text-xs text-slate-500">
            Automated scrutiny of photographic submissions, CAD floor plans, and physical asset claims against AICTE norms
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono">
          Dossier: <strong className="text-slate-900 dark:text-white">{selectedApplication.id}</strong>
        </div>
      </div>

      {/* Statutory Visual Evidence Discipline Note */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Computer Vision Operating Principle: </strong>
          Visual intelligence does not make conclusive determinations from photographs. When visual evidence is ambiguous, incomplete, or leaves counts unverified, the system marks the status as "Additional Evidence Recommended" and advises physical verification by the Expert Visit Committee (EVC).
        </div>
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {infrastructure.map((fac) => (
          <div
            key={fac.id}
            onClick={() => setSelectedFacility(fac)}
            className={`p-5 rounded-xl border transition-all cursor-pointer text-xs space-y-3 ${
              selectedFacility.id === fac.id
                ? 'bg-white dark:bg-slate-900 border-blue-500 ring-1 ring-blue-500 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-blue-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {fac.facilityType}
                </h3>
              </div>
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                  fac.status === 'VERIFIED'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-amber-50 text-amber-700 border-amber-300'
                }`}
              >
                {fac.status}
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono text-slate-400 block uppercase">
                Claimed Facility & Dimensions:
              </span>
              <p className="font-semibold text-slate-900 dark:text-white">
                {fac.claimText}
              </p>
              <div className="text-slate-500 font-mono text-[11px]">
                Submission Claim: <strong className="text-slate-800 dark:text-slate-200">{fac.claimedQuantityOrArea}</strong>
              </div>
            </div>

            {/* AI Observation Box */}
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  AI Observation ({fac.evidenceCount} {fac.evidenceType})
                </span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic">
                "{fac.aiObservation}"
              </p>
            </div>

            {fac.potentialGap && (
              <div className="text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400">
                Potential Norm Gap: {fac.potentialGap}
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">Recommendation: </strong>
              {fac.recommendation}
            </div>
          </div>
        ))}
      </div>

      {/* Visual Evidence Showcase: Computer Laboratory vs Floor Plan */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-blue-600 font-bold block">
              Case Inspection Highlight
            </span>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Computer Laboratory Workstation Verification (APP-2026-1042)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-300 font-bold">
            Physical Inspection Advised
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          {/* Photos analysis breakdown */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="font-bold text-slate-900 dark:text-white block">
              Submitted Photographic Angles (4 Images)
            </span>
            <div className="space-y-1.5 text-slate-600 dark:text-slate-300 text-[11px]">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                <span>Photo 1 (Front Row):</span>
                <span className="font-mono font-semibold">8 Terminals identified</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                <span>Photo 2 (Rear Angle):</span>
                <span className="font-mono font-semibold">10 Terminals identified</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                <span>Photo 3 (Server Rack):</span>
                <span className="font-mono font-semibold">Networking switch verified</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>Photo 4 (Lab Entrance):</span>
                <span className="font-mono font-semibold">6 Terminals identified</span>
              </div>
            </div>
            <div className="pt-2 text-[11px] text-rose-600 font-mono font-bold">
              Cumulative Visible: ~24 Systems (Deficit: 36 Systems vs 60 Claim)
            </div>
          </div>

          {/* Floor Plan Gap Analysis */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700/60 space-y-2">
            <span className="font-bold text-slate-900 dark:text-white block">
              Floor Plan Dimension Cross-Check
            </span>
            <div className="space-y-1.5 text-slate-600 dark:text-slate-300 text-[11px]">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                <span>Submitted Architectural Area:</span>
                <span className="font-mono font-semibold text-rose-600">86 m²</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-1">
                <span>Configured AICTE Norm (60 Seats):</span>
                <span className="font-mono font-semibold text-emerald-600">120 m²</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>Potential Spatial Gap:</span>
                <span className="font-mono font-semibold text-rose-600">34 m² Space Deficit</span>
              </div>
            </div>
            <p className="pt-2 text-[11px] text-slate-500 leading-relaxed italic">
              "Area deficit indicates laboratory room may not comfortably support 60 simultaneous student workstations under safety clearance norms."
            </p>
          </div>

          {/* Officer Decision Guidance */}
          <div className="p-4 bg-slate-900 text-white rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-blue-400 block font-display">
              Officer Action Options
            </span>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Automated evaluation flags this facility for physical verification rather than automatic rejection.
            </p>
            <div className="space-y-1.5 pt-1 text-[11px]">
              <div className="p-2 bg-slate-800 rounded border border-slate-700">
                1. Request 360-degree panoramic geotagged video
              </div>
              <div className="p-2 bg-slate-800 rounded border border-slate-700">
                2. Request GST purchase tax invoice & asset register
              </div>
              <div className="p-2 bg-blue-950/80 rounded border border-blue-700 text-blue-200 font-semibold">
                3. Flag for Expert Visit Committee (EVC) on-site inspection
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
