import React, { useState, useMemo } from 'react';
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Building,
  ArrowRight,
  Eye,
  SlidersHorizontal,
  FileCheck,
  AlertOctagon,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Filter,
  ShieldAlert,
  Inbox,
  UserCheck,
  X,
  History,
  FileWarning,
  Play,
  CheckCircle,
  Bookmark,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Application, AttentionPriority, VerificationStatus, OfficerTask, TaskStatus } from '../types';

export const DashboardView: React.FC = () => {
  const {
    applications,
    openApplication,
    currentUser,
    notifications,
    auditEvents,
    markNotificationRead,
    tasks,
    updateTaskStatus,
    lastVisitedCase,
  } = useApp();

  // Tasks Filter state
  const [taskPriorityFilter, setTaskPriorityFilter] = useState<string>('all');
  const [taskStatusFilter, setTaskStatusFilter] = useState<string>('all');
  const [activeDashboardTab, setActiveDashboardTab] = useState<'applications' | 'tasks'>('applications');

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');
  const [attentionFilter, setAttentionFilter] = useState<string>('all');
  const [quickFilter, setQuickFilter] = useState<string | null>(null);

  const officerName = currentUser ? currentUser.name : 'Dr. Rajeshwar Pant';
  const officerDesignation = currentUser ? currentUser.designation : 'Senior Scrutiny Officer';
  const officerDept = currentUser ? currentUser.department : 'Bureau of Approval & Regulatory Compliance';

  // Practical Workload Calculations
  const totalAssigned = applications.length;
  const awaitingReview = applications.filter(
    (a) => a.verificationStatus === 'Under Scrutiny' || a.verificationStatus === 'Pending Review'
  ).length;
  const clarificationsReceived = applications.filter((a) => a.verificationStatus === 'Deficiency Issued').length;
  const highAttention = applications.filter(
    (a) => a.attentionLevel === 'CRITICAL REVIEW' || a.attentionLevel === 'HIGH'
  ).length;
  const pendingSourceVerif = applications.filter(
    (a) => a.verificationStatus === 'Source Verification' || a.pendingVerificationCount > 0
  ).length;
  const inspectionRecommended = applications.filter((a) => a.inspectionRecommended).length;

  // Filtered Applications
  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      // Quick workload card filter
      if (quickFilter === 'awaiting-review' && app.verificationStatus !== 'Under Scrutiny' && app.verificationStatus !== 'Pending Review') {
        return false;
      }
      if (quickFilter === 'clarifications' && app.verificationStatus !== 'Deficiency Issued') {
        return false;
      }
      if (quickFilter === 'high-attention' && app.attentionLevel !== 'CRITICAL REVIEW' && app.attentionLevel !== 'HIGH') {
        return false;
      }
      if (quickFilter === 'pending-source' && app.verificationStatus !== 'Source Verification' && app.pendingVerificationCount === 0) {
        return false;
      }
      if (quickFilter === 'inspection' && !app.inspectionRecommended) {
        return false;
      }

      // Dropdown filters
      if (categoryFilter !== 'all' && app.category !== categoryFilter) return false;
      if (stageFilter !== 'all' && app.verificationStatus !== stageFilter) return false;
      if (attentionFilter !== 'all' && app.attentionLevel !== attentionFilter) return false;

      // Text Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchId = app.id.toLowerCase().includes(q);
        const matchName = app.institutionName.toLowerCase().includes(q);
        const matchAicte = app.aicteId.toLowerCase().includes(q);
        if (!matchId && !matchName && !matchAicte) return false;
      }

      return true;
    });
  }, [applications, quickFilter, categoryFilter, stageFilter, attentionFilter, searchQuery]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setStageFilter('all');
    setAttentionFilter('all');
    setQuickFilter(null);
  };

  // Filtered Tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (taskPriorityFilter !== 'all' && t.priority !== taskPriorityFilter) return false;
      if (taskStatusFilter !== 'all' && t.status !== taskStatusFilter) return false;
      return true;
    });
  }, [tasks, taskPriorityFilter, taskStatusFilter]);

  const pendingTasksCount = tasks.filter((t) => t.status === 'Pending').length;
  const criticalTasksCount = tasks.filter((t) => t.priority === 'CRITICAL' && t.status !== 'Completed').length;

  return (
    <div className="space-y-6">
      {/* Welcome Area: Restrained Official Operational Header */}
      <div className="bg-white dark:bg-slate-900 rounded-xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded font-bold border border-blue-200 dark:border-blue-800">
                Regulatory Workspace
              </span>
              <span className="text-slate-400 font-mono text-xs">·</span>
              <span className="text-xs text-slate-500 font-mono">PRAMAAN Operational Desk</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-1">
              Welcome back, {officerName}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              <strong className="text-slate-700 dark:text-slate-300">{officerDesignation}</strong> · {officerDept}
            </p>
          </div>

          <div className="text-left sm:text-right text-xs">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">Today's Scrutiny Status</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center sm:justify-end gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              12 Active Case Dossiers in Jurisdiction
            </span>
          </div>
        </div>

        {/* Continue Last Case Card & Today's Work Triage Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Continue Last Case */}
          {lastVisitedCase && (
            <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span className="text-[10px] uppercase font-mono font-bold text-blue-700 dark:text-blue-300">
                    Continue Last Case
                  </span>
                  <span className="text-slate-400 text-[10px]">·</span>
                  <span className="text-[10px] font-mono text-slate-500">
                    Saved: {lastVisitedCase.savedAt.split(',')[1] || lastVisitedCase.savedAt}
                  </span>
                </div>
                <div className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                  {lastVisitedCase.applicationId} — {lastVisitedCase.institutionName}
                </div>
                <div className="text-[11px] text-slate-500 font-mono">
                  Stage: {lastVisitedCase.currentStage}
                </div>
              </div>

              <button
                onClick={() =>
                  openApplication(lastVisitedCase.applicationId, lastVisitedCase.lastActiveView || 'application-detail')
                }
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold shrink-0 cursor-pointer transition-colors shadow-2xs flex items-center gap-1"
              >
                <span>Resume Case</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Today's Work Summary */}
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-[10px] uppercase font-mono font-bold text-slate-700 dark:text-slate-300">
                  Today's Triage Priorities
                </span>
                <span className="text-slate-400 text-[10px]">·</span>
                <span className="text-[10px] font-mono text-amber-600 font-bold">
                  {criticalTasksCount} Critical Items Due
                </span>
              </div>
              <div className="text-xs text-slate-700 dark:text-slate-300 line-clamp-1">
                APP-2026-1042 Fire NOC check · APP-2026-1087 Rectification revalidation
              </div>
              <div className="text-[11px] text-slate-500">
                {pendingTasksCount} total officer tasks pending action
              </div>
            </div>

            <button
              onClick={() => setActiveDashboardTab('tasks')}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-xs font-medium shrink-0 cursor-pointer transition-colors"
            >
              <span>View Tasks ({pendingTasksCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Practical Workload Cards (Clickable to Filter) */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display">
            Operational Workload & Priority Triage
          </span>
          {quickFilter && (
            <button
              onClick={() => setQuickFilter(null)}
              className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Reset card filter</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Card 1: Assigned to Me */}
          <div
            onClick={() => setQuickFilter(null)}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === null
                ? 'border-blue-500 ring-1 ring-blue-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">Assigned Cases</span>
            <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
              {totalAssigned}
            </span>
            <span className="text-[10px] text-slate-500 block font-mono mt-0.5">Full jurisdiction</span>
          </div>

          {/* Card 2: Awaiting Review */}
          <div
            onClick={() => setQuickFilter('awaiting-review')}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === 'awaiting-review'
                ? 'border-blue-500 ring-1 ring-blue-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">Awaiting My Review</span>
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono tabular-nums">
              {awaitingReview}
            </span>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 block font-mono mt-0.5">
              Preliminary scrutiny
            </span>
          </div>

          {/* Card 3: Clarifications Received */}
          <div
            onClick={() => setQuickFilter('clarifications')}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === 'clarifications'
                ? 'border-blue-500 ring-1 ring-blue-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">Clarifications / Def.</span>
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono tabular-nums">
              {clarificationsReceived}
            </span>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 block font-mono mt-0.5">
              Institution responses
            </span>
          </div>

          {/* Card 4: High Attention Cases */}
          <div
            onClick={() => setQuickFilter('high-attention')}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === 'high-attention'
                ? 'border-rose-500 ring-1 ring-rose-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">High Attention</span>
            <span className="text-2xl font-bold text-rose-600 dark:text-rose-400 font-mono tabular-nums">
              {highAttention}
            </span>
            <span className="text-[10px] text-rose-600 dark:text-rose-400 block font-mono mt-0.5">
              Statutory discrepancies
            </span>
          </div>

          {/* Card 5: Pending Source Verification */}
          <div
            onClick={() => setQuickFilter('pending-source')}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === 'pending-source'
                ? 'border-blue-500 ring-1 ring-blue-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">Source Verification</span>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-200 font-mono tabular-nums">
              {pendingSourceVerif}
            </span>
            <span className="text-[10px] text-slate-500 block font-mono mt-0.5">External API checks</span>
          </div>

          {/* Card 6: Inspection Recommendations */}
          <div
            onClick={() => setQuickFilter('inspection')}
            className={`p-3.5 bg-white dark:bg-slate-900 rounded-xl border transition-all cursor-pointer shadow-2xs ${
              quickFilter === 'inspection'
                ? 'border-amber-500 ring-1 ring-amber-500/20'
                : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] uppercase font-mono text-slate-500 block">Inspection Flagged</span>
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono tabular-nums">
              {inspectionRecommended}
            </span>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 block font-mono mt-0.5">
              EVC physical visit
            </span>
          </div>
        </div>
      </div>

      {/* Main Operational Workspace: Table / Tasks (Left 8 cols) & Activity Feed (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Assigned Applications Table or Tasks */}
        <div className="lg:col-span-8 space-y-4">
          {/* Workspace Tabs: Applications Docket vs Tasks */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <button
              onClick={() => setActiveDashboardTab('applications')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                activeDashboardTab === 'applications'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Assigned Applications Docket ({filteredApps.length})</span>
            </button>

            <button
              onClick={() => setActiveDashboardTab('tasks')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
                activeDashboardTab === 'tasks'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Actionable Tasks ({pendingTasksCount} Pending)</span>
              {criticalTasksCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              )}
            </button>
          </div>

          {/* TAB 1: ACTIONABLE TASKS VIEW */}
          {activeDashboardTab === 'tasks' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden space-y-3 p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                    Pending Officer Tasks & Regulatory Action Items
                  </h3>
                  <p className="text-xs text-slate-500">
                    Specific operational duties requiring review, discrepancy checks, or deficiency issuance
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Priority Filter */}
                  <select
                    value={taskPriorityFilter}
                    onChange={(e) => setTaskPriorityFilter(e.target.value)}
                    className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <option value="all">All Priorities</option>
                    <option value="CRITICAL">Critical</option>
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                  </select>

                  {/* Status Filter */}
                  <select
                    value={taskStatusFilter}
                    onChange={(e) => setTaskStatusFilter(e.target.value)}
                    className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Task Items List */}
              <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
                {filteredTasks.length === 0 ? (
                  <div className="py-8 text-center text-slate-400">
                    <CheckCircle className="w-6 h-6 mx-auto mb-1 text-emerald-500" />
                    <p className="font-medium text-xs text-slate-700 dark:text-slate-300">
                      No tasks matching active filters
                    </p>
                  </div>
                ) : (
                  filteredTasks.map((t) => (
                    <div
                      key={t.id}
                      className={`p-3.5 rounded-xl border transition-all text-xs space-y-2 ${
                        t.status === 'Completed'
                          ? 'bg-slate-50/60 dark:bg-slate-850/40 border-slate-200 dark:border-slate-800 opacity-70'
                          : t.priority === 'CRITICAL'
                          ? 'bg-rose-50/30 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                                t.priority === 'CRITICAL'
                                  ? 'bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800'
                                  : t.priority === 'HIGH'
                                  ? 'bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800'
                                  : 'bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800'
                              }`}
                            >
                              {t.priority}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">·</span>
                            <span className="text-[11px] font-mono text-slate-500">
                              Due: <strong className="text-slate-800 dark:text-slate-200">{t.dueDate}</strong>
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">·</span>
                            <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 font-bold">
                              {t.applicationId}
                            </span>
                          </div>

                          <h4 className="font-bold text-xs text-slate-900 dark:text-white">
                            {t.title}
                          </h4>

                          <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                            {t.summary}
                          </p>
                          <div className="text-[10px] text-slate-400 font-mono">
                            Institution: {t.institutionName} · Action: {t.actionType}
                          </div>
                        </div>

                        {/* Status Toggle & Action Button */}
                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <select
                            value={t.status}
                            onChange={(e) => updateTaskStatus(t.id, e.target.value as TaskStatus)}
                            className="px-2 py-0.5 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>

                          <button
                            onClick={() => openApplication(t.applicationId, t.targetView)}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-medium text-[11px] cursor-pointer transition-colors shadow-2xs flex items-center gap-1"
                          >
                            <span>Take Action</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: APPLICATIONS TABLE VIEW */}
          {activeDashboardTab === 'applications' && (
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
              {/* Table Header & Controls */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                      Assigned Applications & Scrutiny Docket
                    </h3>
                    <p className="text-xs text-slate-500">
                      Click any application row or "Open" to enter detailed regulatory verification.
                    </p>
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    Showing {filteredApps.length} of {applications.length}
                  </div>
                </div>

              {/* Search & Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 text-xs">
                {/* Search */}
                <div className="sm:col-span-5 relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by App ID, Institution, or AICTE ID..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 text-xs"
                  />
                </div>

                {/* Stage Filter */}
                <div className="sm:col-span-3">
                  <select
                    value={stageFilter}
                    onChange={(e) => setStageFilter(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs cursor-pointer"
                  >
                    <option value="all">All Stages</option>
                    <option value="Under Scrutiny">Under Scrutiny</option>
                    <option value="Source Verification">Source Verification</option>
                    <option value="Inspection Suggested">Inspection Suggested</option>
                    <option value="Deficiency Issued">Deficiency Issued</option>
                    <option value="Compliance Cleared">Compliance Cleared</option>
                  </select>
                </div>

                {/* Priority Filter */}
                <div className="sm:col-span-3">
                  <select
                    value={attentionFilter}
                    onChange={(e) => setAttentionFilter(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs cursor-pointer"
                  >
                    <option value="all">All Priority Levels</option>
                    <option value="CRITICAL REVIEW">Critical Review</option>
                    <option value="HIGH">High Attention</option>
                    <option value="MEDIUM">Medium Attention</option>
                    <option value="LOW">Low / Clean</option>
                  </select>
                </div>

                {/* Clear Filters */}
                <div className="sm:col-span-1">
                  <button
                    onClick={handleClearFilters}
                    className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-center font-medium transition-colors cursor-pointer text-xs"
                    title="Clear all filters"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Applications Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 px-3">Application ID</th>
                    <th className="py-2.5 px-3">Institution</th>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Stage</th>
                    <th className="py-2.5 px-3">Attention Level</th>
                    <th className="py-2.5 px-3">Assigned Officer</th>
                    <th className="py-2.5 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredApps.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        <Inbox className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                        <p className="font-medium text-xs text-slate-600 dark:text-slate-300">
                          No matching applications found
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Try adjusting your search criteria or clearing active filters.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredApps.map((app) => (
                      <tr
                        key={app.id}
                        onClick={() => openApplication(app.id)}
                        className="hover:bg-blue-50/40 dark:hover:bg-slate-800/40 cursor-pointer transition-colors group"
                      >
                        <td className="py-3 px-3 font-mono font-bold text-blue-600 dark:text-blue-400 whitespace-nowrap">
                          {app.id}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                            {app.institutionName}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            AICTE ID: {app.aicteId} · {app.state}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-300 whitespace-nowrap text-[11px]">
                          {app.category}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {app.verificationStatus}
                          </span>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase border ${
                              app.attentionLevel === 'CRITICAL REVIEW'
                                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-900'
                                : app.attentionLevel === 'HIGH'
                                ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-900'
                                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-900'
                            }`}
                          >
                            {app.attentionLevel}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-600 dark:text-slate-300 text-[11px] whitespace-nowrap">
                          {app.assignedOfficer || officerName}
                        </td>
                        <td className="py-3 px-3 text-right whitespace-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openApplication(app.id);
                            }}
                            className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-medium text-[11px] transition-colors cursor-pointer inline-flex items-center gap-1 shadow-2xs"
                          >
                            <span>Open</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          )}
        </div>

        {/* Right Column: Recent Activity Feed & Quick Alerts */}
        <div className="lg:col-span-4 space-y-4">
          {/* Recent Activity Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-blue-500" />
                <span>Recent Regulatory Activity</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Live Audit Trail</span>
            </div>

            <div className="space-y-3">
              {auditEvents.slice(0, 5).map((evt) => (
                <div key={evt.id} className="text-xs space-y-0.5 border-l-2 border-blue-500/60 pl-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold text-slate-900 dark:text-white text-[11px]">
                      {evt.action}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{evt.timestamp.split(',')[1] || evt.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                    {evt.result}
                  </p>
                  {evt.applicationId && (
                    <button
                      onClick={() => openApplication(evt.applicationId!)}
                      className="text-[10px] font-mono text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      Dossier: {evt.applicationId} →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Critical Attention Notifications */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                <span>Pending Matters & Alerts</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {notifications.filter((n) => !n.read).length} unread
              </span>
            </div>

            <div className="space-y-2.5">
              {notifications.slice(0, 4).map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => {
                    markNotificationRead(notif.id);
                    if (notif.applicationId) {
                      openApplication(notif.applicationId);
                    }
                  }}
                  className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                    !notif.read
                      ? 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/60'
                      : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="font-semibold text-slate-900 dark:text-white text-[11px]">
                      {notif.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">{notif.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                    {notif.message}
                  </p>
                  {notif.applicationId && (
                    <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 mt-1 inline-block">
                      Case: {notif.applicationId}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Statutory Governance Card */}
          <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-700/80 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white block mb-0.5">
              AICTE Regulatory Governance Standard
            </strong>
            PRAMAAN assists scrutiny with automated entity extraction, cross-referencing and statutory rules checking. Regulatory determinations remain exclusively with authorized officers.
          </div>
        </div>
      </div>
    </div>
  );
};
