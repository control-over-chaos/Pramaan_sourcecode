import React from 'react';
import {
  ArrowLeft,
  FileSpreadsheet,
  FileSearch,
  CheckCircle,
  SlidersHorizontal,
  Box,
  AlertOctagon,
  History,
  FileText,
  ChevronRight,
  ShieldAlert,
  Building,
  Save,
  Check,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CaseHeaderBanner: React.FC = () => {
  const {
    selectedApplication,
    currentView,
    setCurrentView,
    clearSelectedApplication,
    setIsReportOpen,
    currentUser,
    saveAndContinueLater,
    saveToast,
    dismissSaveToast,
  } = useApp();

  const CASE_TABS = [
    { id: 'application-detail', label: 'Summary & Actions', icon: FileSpreadsheet },
    { id: 'document-intelligence', label: 'Documents & OCR', icon: FileSearch },
    { id: 'verification-hub', label: 'Source Verification', icon: CheckCircle },
    { id: 'compliance-engine', label: 'Compliance Review', icon: SlidersHorizontal },
    { id: 'infrastructure', label: 'Infrastructure Review', icon: Box },
    { id: 'ai-findings', label: 'AI Findings & Forensics', icon: AlertOctagon },
    { id: 'audit-trail', label: 'Case Audit Trail', icon: History },
  ];

  const assignedOfficerDisplay =
    selectedApplication.assignedOfficer || (currentUser ? currentUser.name : 'Dr. Rajeshwar Pant');

  // 6-Stage Regulatory Workflow Progress Tracker
  const WORKFLOW_STAGES = [
    { id: 'stage-1', label: 'Submitted', status: 'completed' },
    { id: 'stage-2', label: 'Completeness Check', status: 'completed' },
    {
      id: 'stage-3',
      label: 'Document Scrutiny',
      status: selectedApplication.verificationStatus === 'Pending Review' ? 'pending' : 'active',
    },
    {
      id: 'stage-4',
      label: 'Source Verification',
      status:
        selectedApplication.verificationStatus === 'Source Verification'
          ? 'active'
          : selectedApplication.pendingVerificationCount === 0
          ? 'completed'
          : 'pending',
    },
    {
      id: 'stage-5',
      label: 'Compliance Review',
      status: selectedApplication.verificationStatus === 'Compliance Cleared' ? 'completed' : 'pending',
    },
    {
      id: 'stage-6',
      label: 'Executive Review & Order',
      status: selectedApplication.verificationStatus === 'Verified' ? 'completed' : 'pending',
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mb-6">
      {/* Save Toast Feedback */}
      {saveToast && (
        <div className="bg-emerald-600 text-white px-4 py-2 text-xs flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span className="font-medium">{saveToast}</span>
          </div>
          <button
            onClick={dismissSaveToast}
            className="text-emerald-200 hover:text-white text-xs cursor-pointer font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top Breadcrumb & Actions Bar */}
      <div className="bg-slate-900 px-4 sm:px-6 py-2.5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs flex-wrap">
          <button
            onClick={clearSelectedApplication}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-medium transition-colors cursor-pointer text-[11px]"
            title="Return to Officer Workspace"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Officer Workspace</span>
          </button>
          <span className="text-slate-600">/</span>
          <button
            onClick={() => setCurrentView('applications')}
            className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            My Applications
          </button>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="font-mono text-blue-300 font-bold">{selectedApplication.id}</span>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-slate-300 capitalize">
            {CASE_TABS.find((t) => t.id === currentView)?.label || currentView.replace('-', ' ')}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Save & Continue Later Button */}
          <button
            onClick={saveAndContinueLater}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 hover:text-white font-medium text-xs transition-colors cursor-pointer"
            title="Save your current review progress and return to workspace later"
          >
            <Save className="w-3.5 h-3.5 text-blue-400" />
            <span>Save & Continue Later</span>
          </button>

          <button
            onClick={() => setIsReportOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors cursor-pointer shadow-xs"
            title="Generate Printable Official AICTE Dossier Report"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Validation Report</span>
          </button>
        </div>
      </div>

      {/* Primary Case Dossier Metadata Strip with 5-Second Clarity */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-50 via-white to-blue-50/30 dark:from-slate-900 dark:to-slate-850 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[10px] font-mono uppercase bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded font-bold border border-blue-200 dark:border-blue-800">
                Active Case File
              </span>
              <span className="text-xs text-slate-400 font-mono">·</span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                AICTE ID: <strong className="text-slate-800 dark:text-slate-200">{selectedApplication.aicteId}</strong>
              </span>
              <span className="text-xs text-slate-400 font-mono">·</span>
              <span className="text-xs text-slate-600 dark:text-slate-300">
                Region: <strong className="text-slate-800 dark:text-slate-200">{selectedApplication.state}</strong>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {selectedApplication.institutionName}
            </h2>

            <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-300 flex-wrap pt-0.5">
              <span>
                Application Type: <strong className="text-slate-900 dark:text-white">{selectedApplication.category}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span>
                Assigned Officer: <strong className="text-slate-900 dark:text-white">{assignedOfficerDisplay}</strong>
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <span>
                Submitted: <strong className="text-slate-900 dark:text-white font-mono">{selectedApplication.submissionDate}</strong>
              </span>
            </div>
          </div>

          {/* Status & Priority Badges */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Current Stage</span>
              <span className="text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded inline-block border border-slate-200 dark:border-slate-700">
                {selectedApplication.verificationStatus}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-mono text-slate-500 block">Attention Priority</span>
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded inline-block uppercase font-mono border ${
                  selectedApplication.attentionLevel === 'CRITICAL REVIEW'
                    ? 'bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                    : selectedApplication.attentionLevel === 'HIGH'
                    ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                    : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                }`}
              >
                {selectedApplication.attentionLevel}
              </span>
            </div>
          </div>
        </div>

        {/* 5-Second Context Summary Box (Answering: What requires attention? Why? What next?) */}
        {selectedApplication.attentionReasons.length > 0 && (
          <div className="mt-3.5 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white">Requires Attention: </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {selectedApplication.attentionReasons.join(' · ')}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-mono text-slate-500">Next Action:</span>
              <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 font-medium text-[11px]">
                {selectedApplication.expiredDocumentsCount > 0
                  ? 'Issue Deficiency Notice (Fire NOC)'
                  : selectedApplication.crossRecordMismatchesCount > 0
                  ? 'Clarify Approved Intake Baseline'
                  : 'Complete Verification'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 6-Stage Application Workflow Progress Tracker */}
      <div className="bg-slate-100/80 dark:bg-slate-950/60 px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        <div className="flex items-center min-w-[700px] justify-between">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isLast = idx === WORKFLOW_STAGES.length - 1;
            return (
              <React.Fragment key={stage.id}>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
                      stage.status === 'completed'
                        ? 'bg-emerald-600 text-white'
                        : stage.status === 'active'
                        ? 'bg-blue-600 text-white ring-2 ring-blue-400/40 animate-pulse'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {stage.status === 'completed' ? '✓' : idx + 1}
                  </span>
                  <span
                    className={`text-xs ${
                      stage.status === 'completed'
                        ? 'font-medium text-emerald-700 dark:text-emerald-400'
                        : stage.status === 'active'
                        ? 'font-bold text-blue-700 dark:text-blue-300'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
                {!isLast && (
                  <div className="flex-1 h-0.5 mx-2 bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full ${
                        stage.status === 'completed' ? 'bg-emerald-500' : 'bg-transparent'
                      }`}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Case Sub-Navigation Tabs */}
      <div className="bg-slate-50 dark:bg-slate-950 px-4 flex items-center gap-1 overflow-x-auto text-xs border-b border-slate-200 dark:border-slate-800">
        {CASE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2.5 font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap text-xs ${
                isActive
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-slate-900'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

