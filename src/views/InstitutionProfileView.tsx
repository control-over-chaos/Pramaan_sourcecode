import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  History,
  FileText,
  Award,
  Users,
  Layers,
  MapPin,
  ChevronRight,
  Shield,
  FileCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const InstitutionProfileView: React.FC = () => {
  const { institutions, selectedInstitutionId, setSelectedInstitutionId, setSelectedApplicationId, setCurrentView } = useApp();

  const currentInstitution = institutions.find((i) => i.id === selectedInstitutionId) || institutions[0];

  return (
    <div className="space-y-5">
      {/* View Header with Institution Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Institutional Master Archive
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Institution 360° Intelligence</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            {currentInstitution.name}
          </h1>
          <p className="text-xs text-slate-500">
            AICTE Permanent Institute ID: <strong className="text-slate-700 dark:text-slate-300 font-mono">{currentInstitution.aicteId}</strong> · Established {currentInstitution.establishedYear}
          </p>
        </div>

        {/* Institution Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-500 shrink-0">Switch Institution:</label>
          <select
            value={currentInstitution.id}
            onChange={(e) => setSelectedInstitutionId(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {institutions.map((inst) => (
              <option key={inst.id} value={inst.id}>
                {inst.name} ({inst.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top Profile Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Approval Trajectory</span>
          <span className="text-xs font-bold text-slate-900 dark:text-white block mt-0.5">
            {currentInstitution.currentApprovalStatus}
          </span>
          <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono block mt-1">
            4 Consecutive Cycles Recorded
          </span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Approved Intake</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {currentInstitution.intakeTotal} Seats
          </span>
          <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
            Across {currentInstitution.programmes.length} Technical Programmes
          </span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Sanctioned Faculty</span>
          <span className="text-xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
            {currentInstitution.facultyTotal} Teachers
          </span>
          <span className="text-[10px] text-emerald-600 font-mono block mt-0.5">
            SFR Conforms to 1:20 Norm
          </span>
        </div>

        <div className="p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs">
          <span className="text-[10px] uppercase font-mono text-slate-500 block">Campus Location</span>
          <span className="text-xs font-semibold text-slate-900 dark:text-white block mt-0.5 truncate">
            {currentInstitution.city}, {currentInstitution.state}
          </span>
          <span className="text-[10px] text-slate-500 font-mono block mt-1 truncate">
            {currentInstitution.address}
          </span>
        </div>
      </div>

      {/* Multi-Year Approval Timeline */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white font-display">
              Multi-Year AICTE Approval Timeline & Statutory Outcomes
            </h3>
          </div>
          <span className="text-xs text-slate-500 font-mono">Archive Synchronized</span>
        </div>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {currentInstitution.previousApplications.map((app, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-900 bg-blue-600 group-hover:scale-125 transition-transform" />

              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      AY {app.year}-{app.year + 1 - 2000} ({app.category})
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
                        app.outcome.includes('Approved')
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-amber-50 text-amber-700 border-amber-300'
                      }`}
                    >
                      {app.outcome}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                    Order Ref: {app.eoaLetterRef}
                  </p>
                </div>

                <div className="text-[11px] text-slate-400 font-mono">
                  AICTE Bureau Records
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Compliance History & Inspection History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Compliance History */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Historical Deficiency & Rectification Record
            </h3>
          </div>

          <div className="space-y-2.5">
            {currentInstitution.complianceHistory.length > 0 ? (
              currentInstitution.complianceHistory.map((c, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">Year {c.year}</span>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">
                      {c.deficienciesFound === 0 ? 'Zero Deficiencies' : 'Rectified Prior to Clearance'}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-[11px]">{c.notes}</p>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-400 font-mono">
                No historical compliance notices on record.
              </div>
            )}
          </div>
        </div>

        {/* EVC Inspection History */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Shield className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Expert Visit Committee (EVC) Inspection Archive
            </h3>
          </div>

          <div className="space-y-2.5">
            {currentInstitution.inspectionHistory.length > 0 ? (
              currentInstitution.inspectionHistory.map((ins, i) => (
                <div key={i} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 dark:text-white">{ins.type}</span>
                    <span className="text-[10px] font-mono text-slate-400">{ins.date}</span>
                  </div>
                  <div className="text-[11px] text-slate-500">Lead Inspector: {ins.leadInspector}</div>
                  <p className="text-slate-700 dark:text-slate-300 text-[11px] italic">
                    "{ins.recommendation}"
                  </p>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-slate-400 font-mono">
                Periodic inspection cycle scheduled for next academic year.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
