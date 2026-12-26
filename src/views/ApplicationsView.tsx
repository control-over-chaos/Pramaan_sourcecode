import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  SlidersHorizontal,
  Building,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ApplicationCategory, AttentionPriority, VerificationStatus } from '../types';

export const ApplicationsView: React.FC = () => {
  const {
    applications,
    openApplication,
    applicationListFilters,
    setApplicationListFilters,
    resetApplicationListFilters,
  } = useApp();

  const {
    searchQuery,
    category: selectedCategory,
    state: selectedState,
    status: selectedStatus,
    priority: selectedPriority,
    inspectionOnly,
    sortField,
    sortAsc,
  } = applicationListFilters;

  const setSearchQuery = (val: string) =>
    setApplicationListFilters((prev) => ({ ...prev, searchQuery: val }));
  const setSelectedCategory = (val: string) =>
    setApplicationListFilters((prev) => ({ ...prev, category: val }));
  const setSelectedState = (val: string) =>
    setApplicationListFilters((prev) => ({ ...prev, state: val }));
  const setSelectedStatus = (val: string) =>
    setApplicationListFilters((prev) => ({ ...prev, status: val }));
  const setSelectedPriority = (val: string) =>
    setApplicationListFilters((prev) => ({ ...prev, priority: val }));
  const setInspectionOnly = (val: boolean) =>
    setApplicationListFilters((prev) => ({ ...prev, inspectionOnly: val }));
  const setSortField = (val: 'id' | 'submissionDate' | 'progress' | 'score') =>
    setApplicationListFilters((prev) => ({ ...prev, sortField: val }));
  const setSortAsc = (val: boolean) =>
    setApplicationListFilters((prev) => ({ ...prev, sortAsc: val }));

  // Derive unique states
  const states = useMemo(() => {
    return Array.from(new Set(applications.map((a) => a.state))).sort();
  }, [applications]);

  // Filtered applications
  const filteredApps = useMemo(() => {
    return applications
      .filter((app) => {
        if (selectedCategory !== 'all' && app.category !== selectedCategory) return false;
        if (selectedState !== 'all' && app.state !== selectedState) return false;
        if (selectedStatus !== 'all' && app.verificationStatus !== selectedStatus) return false;
        if (selectedPriority !== 'all' && app.attentionLevel !== selectedPriority) return false;
        if (inspectionOnly && !app.inspectionRecommended) return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchId = app.id.toLowerCase().includes(q);
          const matchName = app.institutionName.toLowerCase().includes(q);
          const matchAicte = app.aicteId.toLowerCase().includes(q);
          if (!matchId && !matchName && !matchAicte) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortField === 'progress') {
          return sortAsc ? a.validationProgress - b.validationProgress : b.validationProgress - a.validationProgress;
        }
        if (sortField === 'score') {
          return sortAsc ? a.complianceScore - b.complianceScore : b.complianceScore - a.complianceScore;
        }
        return sortAsc ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
      });
  }, [
    applications,
    selectedCategory,
    selectedState,
    selectedStatus,
    selectedPriority,
    inspectionOnly,
    searchQuery,
    sortField,
    sortAsc,
  ]);

  const handleOpenDetail = (id: string) => {
    openApplication(id);
  };

  return (
    <div className="space-y-4">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
            Institutional Applications Directory
          </h1>
          <p className="text-xs text-slate-500">
            12 Active Regulatory Scrutiny Dossiers · Automated Extraction & Cross-Record Auditing
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            Showing {filteredApps.length} of {applications.length} applications
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {/* Search Box */}
          <div className="relative sm:col-span-2">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Application ID, Institution Name, AICTE ID..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Application Types</option>
              <option value="Extension of Approval (EoA)">EoA</option>
              <option value="Intake Enhancement">Intake Enhancement</option>
              <option value="Course Addition">Course Addition</option>
              <option value="New Institution">New Institution</option>
            </select>
          </div>

          {/* State Filter */}
          <div>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All States</option>
              {states.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <select
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Attention Levels</option>
              <option value="CRITICAL REVIEW">Critical Review</option>
              <option value="HIGH">High Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="LOW">Low Priority</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Buttons & Inspection Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
              Status:
            </span>
            {['all', 'Under Scrutiny', 'Source Verification', 'Compliance Cleared', 'Deficiency Issued'].map((st) => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  selectedStatus === st
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {st === 'all' ? 'All' : st}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-300 text-xs">
            <input
              type="checkbox"
              checked={inspectionOnly}
              onChange={(e) => setInspectionOnly(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="font-medium text-amber-600 dark:text-amber-400">
              Only Show Inspection Recommended ({applications.filter((a) => a.inspectionRecommended).length})
            </span>
          </label>
        </div>
      </div>

      {/* Main Applications Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th
                  onClick={() => {
                    setSortField('id');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1">
                    <span>Application ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Institution Name & AICTE ID</th>
                <th className="py-3 px-4">Application Type</th>
                <th className="py-3 px-4">State</th>
                <th
                  onClick={() => {
                    setSortField('progress');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1">
                    <span>Progress</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  onClick={() => {
                    setSortField('score');
                    setSortAsc(!sortAsc);
                  }}
                  className="py-3 px-4 cursor-pointer hover:text-slate-900 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1">
                    <span>Compliance</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3 px-4">Verification Status</th>
                <th className="py-3 px-4">Attention Priority</th>
                <th className="py-3 px-4">Assigned Officer</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredApps.map((app) => (
                <tr
                  key={app.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  {/* Application ID */}
                  <td className="py-3.5 px-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                    {app.id}
                  </td>

                  {/* Institution Details */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="font-semibold text-slate-900 dark:text-white truncate">
                      {app.institutionName}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      ID: {app.aicteId} · Submitted: {app.submissionDate}
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4">
                    <span className="text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {app.category}
                    </span>
                  </td>

                  {/* State */}
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                    {app.state}
                  </td>

                  {/* Validation Progress */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-blue-600 h-1.5 rounded-full"
                          style={{ width: `${app.validationProgress}%` }}
                        />
                      </div>
                      <span className="font-mono tabular-nums text-slate-500 text-[11px]">
                        {app.validationProgress}%
                      </span>
                    </div>
                  </td>

                  {/* Compliance Score */}
                  <td className="py-3.5 px-4 font-mono tabular-nums font-semibold">
                    <span
                      className={
                        app.complianceScore >= 90
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : app.complianceScore >= 75
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {app.complianceScore}/100
                    </span>
                  </td>

                  {/* Verification Status */}
                  <td className="py-3.5 px-4">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      {app.verificationStatus}
                    </span>
                    {app.inspectionRecommended && (
                      <span className="block text-[10px] text-amber-600 dark:text-amber-400 font-mono">
                        Inspection Suggested
                      </span>
                    )}
                  </td>

                  {/* Attention Priority */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border whitespace-nowrap ${
                        app.attentionLevel === 'CRITICAL REVIEW'
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                          : app.attentionLevel === 'HIGH'
                          ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                      }`}
                    >
                      {app.attentionLevel}
                    </span>
                  </td>

                  {/* Assigned Officer */}
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 text-[11px]">
                    {app.assignedOfficer}
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleOpenDetail(app.id)}
                      className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                    >
                      Inspect Dossier
                    </button>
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
