import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Printer,
  FileCheck,
  Building2,
  AlertOctagon,
  Eye,
  RefreshCw,
  Send,
  UploadCloud,
  Check,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DocumentItem } from '../types';

export const ApplicationDetailView: React.FC = () => {
  const {
    selectedApplication,
    selectedInstitution,
    documents,
    crossVerifications,
    complianceRules,
    anomalies,
    infrastructure,
    auditEvents,
    updateApplicationStatus,
    setIsReportOpen,
    setIsUploadOpen,
    setIsRectificationOpen,
    currentRole,
    resolveAnomaly,
    officerNotes,
    addOfficerNote,
    currentUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'documents' | 'cross-verification' | 'compliance' | 'infrastructure' | 'ai-findings' | 'audit'
  >('overview');

  const [selectedDocForModal, setSelectedDocForModal] = useState<DocumentItem | null>(null);
  const [officerNote, setOfficerNote] = useState('');
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Filter application specific data
  const appDocs = documents.filter((d) => d.applicationId === selectedApplication.id);
  const appCross = crossVerifications.filter((c) => c.applicationId === selectedApplication.id);
  const appInfra = infrastructure.filter((i) => i.applicationId === selectedApplication.id);
  const appAnomalies = anomalies.filter((a) => a.applicationId === selectedApplication.id);
  const appAudits = auditEvents.filter((e) => e.applicationId === selectedApplication.id || !e.applicationId);

  const handleOfficerAction = (actionName: string, targetStatus?: any) => {
    if (targetStatus) {
      updateApplicationStatus(selectedApplication.id, targetStatus, officerNote || actionName);
    }
    setActionFeedback(`Action recorded: ${actionName}`);
    setTimeout(() => setActionFeedback(null), 3000);
  };

  return (
    <div className="space-y-5">
      {/* Institutional Dossier Header */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                AICTE Scrutiny Dossier
              </span>
              <span className="text-slate-400 font-mono text-xs">·</span>
              <span className="text-xs font-mono text-slate-500">
                AY 2026-27 Approval Cycle
              </span>
            </div>

            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
              {selectedApplication.institutionName}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
              <span>Application ID: <strong className="text-slate-800 dark:text-slate-200 font-mono">{selectedApplication.id}</strong></span>
              <span aria-hidden="true">·</span>
              <span>AICTE ID: <strong className="text-slate-800 dark:text-slate-200 font-mono">{selectedApplication.aicteId}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Category: <strong className="text-slate-800 dark:text-slate-200">{selectedApplication.category}</strong></span>
              <span aria-hidden="true">·</span>
              <span>Submitted: <strong className="text-slate-800 dark:text-slate-200 font-mono">{selectedApplication.submissionDate}</strong></span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsReportOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Validation Report</span>
            </button>

            <button
              onClick={() => setIsUploadOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>Ingest Document (OCR)</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Strip */}
        <div className="flex items-center gap-1 overflow-x-auto border-t border-slate-100 dark:border-slate-800/80 pt-3 text-xs">
          {[
            { id: 'overview', label: 'Overview & Status' },
            { id: 'documents', label: `Documents (${appDocs.length})` },
            { id: 'cross-verification', label: `Cross-Verification (${appCross.length})` },
            { id: 'compliance', label: `Compliance Rules (${complianceRules.length})` },
            { id: 'infrastructure', label: `Infrastructure (${appInfra.length})` },
            { id: 'ai-findings', label: `AI Findings & Forensics (${appAnomalies.length})` },
            { id: 'audit', label: `Audit Trail (${appAudits.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-md font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Action Feedback Toast */}
      {actionFeedback && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{actionFeedback}</span>
        </div>
      )}

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* Statutory Human Review Required Banner */}
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-900/60 rounded-xl p-4 text-amber-900 dark:text-amber-200 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Preliminary Validation Status: Human Officer Review Required
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-200/70 dark:bg-amber-900/80 font-bold">
                Attention: {selectedApplication.attentionLevel}
              </span>
            </div>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              "AI-generated findings are decision-support outputs only. Final regulatory decisions remain with competent AICTE authorities. Automated verification has surfaced 3 potential anomalies requiring human officer judgment."
            </p>
          </div>

          {/* Preliminary Status Numbers Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Completeness</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {selectedApplication.validationProgress}%
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Submitted</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {selectedApplication.documentsSubmittedCount}/{selectedApplication.documentsRequiredCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Verified Docs</span>
              <span className="text-lg font-bold text-emerald-600 font-mono tabular-nums">
                {selectedApplication.documentsVerifiedCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Pending Source</span>
              <span className="text-lg font-bold text-indigo-600 font-mono tabular-nums">
                {selectedApplication.pendingVerificationCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Expired Docs</span>
              <span className="text-lg font-bold text-rose-600 font-mono tabular-nums">
                {selectedApplication.expiredDocumentsCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Mismatches</span>
              <span className="text-lg font-bold text-rose-600 font-mono tabular-nums">
                {selectedApplication.crossRecordMismatchesCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">Anomalies</span>
              <span className="text-lg font-bold text-amber-600 font-mono tabular-nums">
                {selectedApplication.potentialAnomaliesCount}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <span className="text-[10px] text-slate-500 font-mono block">EVC Inspection</span>
              <span className="text-lg font-bold text-amber-600 font-mono">
                {selectedApplication.inspectionRecommended ? 'YES' : 'NO'}
              </span>
            </div>
          </div>

          {/* Attention Factors Breakdown */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Explainable Attention Triggers:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {selectedApplication.attentionReasons.map((reason, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-800 dark:text-slate-200 font-medium">
                    {reason}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Scrutiny Notes Log */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                <span>Officer Scrutiny Notes & Observations ({officerNotes.filter((n) => n.applicationId === selectedApplication.id).length})</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400">Recorded in Audit Ledger</span>
            </div>

            {/* Notes List */}
            <div className="space-y-2.5">
              {officerNotes
                .filter((n) => n.applicationId === selectedApplication.id)
                .map((note) => (
                  <div
                    key={note.id}
                    className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {note.authorName} ({note.authorRole})
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                          {note.noteType}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{note.timestamp}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {note.noteText}
                    </p>
                  </div>
                ))}
            </div>

            {/* Add Note Input Box */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
              <input
                type="text"
                value={officerNote}
                onChange={(e) => setOfficerNote(e.target.value)}
                placeholder="Append official scrutiny note or observation to this case file..."
                className="flex-1 px-3 py-1.5 text-xs rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                onClick={() => {
                  if (officerNote.trim()) {
                    addOfficerNote({
                      applicationId: selectedApplication.id,
                      authorName: currentUser ? currentUser.name : 'Dr. Rajeshwar Pant',
                      authorRole: currentUser ? currentUser.designation : 'Senior Scrutiny Officer',
                      noteText: officerNote.trim(),
                      noteType: 'Internal Scrutiny Note',
                    });
                    setOfficerNote('');
                    setActionFeedback('Officer note appended to dossier');
                    setTimeout(() => setActionFeedback(null), 3000);
                  }
                }}
                disabled={!officerNote.trim()}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md text-xs font-semibold cursor-pointer transition-colors shrink-0"
              >
                Add Note
              </button>
            </div>
          </div>

          {/* Scrutiny Officer Action Console */}
          <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider font-display text-blue-400">
                Authorized AICTE Officer Decision Workflow
              </h3>
              <span className="text-[10px] font-mono text-slate-400">
                Logged in as: {currentRole}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => setIsRectificationOpen(true)}
                className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Issue Deficiency Notice</span>
              </button>

              <button
                onClick={() => handleOfficerAction('Inspection Recommended to EVC', 'Inspection Suggested')}
                className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Recommend Expert Visit (EVC)</span>
              </button>

              <button
                onClick={() => handleOfficerAction('Validation Stage Approved', 'Under Scrutiny')}
                className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approve Preliminary Stage</span>
              </button>

              <button
                onClick={() => handleOfficerAction('Compliance Cleared by Authority', 'Compliance Cleared')}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Grant Compliance Clearance</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DOCUMENTS */}
      {activeTab === 'documents' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                  Submitted Statutory Instruments ({appDocs.length})
                </h3>
                <p className="text-xs text-slate-500">
                  OCR structured extraction, digital validity and authority authentication
                </p>
              </div>

              <button
                onClick={() => setIsUploadOpen(true)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Upload New Document</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 px-4">Document Category</th>
                    <th className="py-2.5 px-4">File Name & Format</th>
                    <th className="py-2.5 px-4">Certificate #</th>
                    <th className="py-2.5 px-4">Confidence</th>
                    <th className="py-2.5 px-4">Verification Status</th>
                    <th className="py-2.5 px-4">Trusted Source</th>
                    <th className="py-2.5 px-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {appDocs.map((doc) => (
                    <tr
                      key={doc.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                        {doc.category}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-mono text-slate-800 dark:text-slate-200">
                          {doc.fileName}
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {doc.fileFormat} · {doc.fileSize}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-700 dark:text-slate-300">
                        {doc.certificateNumber || 'N/A'}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        {doc.extractionConfidence}%
                      </td>
                      <td className="py-3 px-4 font-bold font-mono">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded border ${
                            doc.verificationStatus === 'VERIFIED'
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                              : doc.verificationStatus === 'EXPIRED'
                              ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                              : doc.verificationStatus === 'MISMATCH DETECTED'
                              ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                          }`}
                        >
                          {doc.verificationStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[11px] text-slate-600 dark:text-slate-400">
                        {doc.verificationSource}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedDocForModal(doc)}
                          className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium text-xs transition-colors cursor-pointer"
                        >
                          View Extracted Fields
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CROSS VERIFICATION */}
      {activeTab === 'cross-verification' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Cross-Document & Historical AICTE Record Comparison Engine
            </h3>
            <p className="text-xs text-slate-500">
              Triangulating institutional proposals against uploaded certificates and historical AICTE approval archives
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {appCross.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                      Field: {item.fieldName}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
                        item.result === 'MATCH'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                          : 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                      }`}
                    >
                      {item.result}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">Severity: {item.severity}</span>
                </div>

                {/* 3-Way Side-by-Side Comparison Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60">
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Current Application Claim
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">
                      {item.currentApplicationValue}
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-lg border border-slate-200 dark:border-slate-700/60">
                    <span className="text-[10px] uppercase font-mono text-slate-500 block">
                      Uploaded Certificate Evidence
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">
                      {item.uploadedDocumentValue}
                    </span>
                  </div>

                  <div className="p-3 bg-blue-50/70 dark:bg-blue-950/40 rounded-lg border border-blue-200 dark:border-blue-800">
                    <span className="text-[10px] uppercase font-mono text-blue-700 dark:text-blue-300 block">
                      Historical AICTE Master Record
                    </span>
                    <span className="text-sm font-bold text-blue-900 dark:text-blue-100 mt-1 block font-mono">
                      {item.previousAicteRecordValue}
                    </span>
                  </div>
                </div>

                {/* AI Explanation & Officer Recommendation */}
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-xs space-y-1">
                  <div>
                    <strong className="text-slate-900 dark:text-white">Explanation: </strong>
                    <span className="text-slate-600 dark:text-slate-300">{item.explanation}</span>
                  </div>
                  <div>
                    <strong className="text-slate-900 dark:text-white">Recommendation: </strong>
                    <span className="text-blue-600 dark:text-blue-400 font-medium">{item.recommendation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: COMPLIANCE ENGINE */}
      {activeTab === 'compliance' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                Applicable Regulatory Checklist: AICTE Approval Process Rules
              </h3>
              <span className="text-[11px] font-mono text-slate-500">
                Rule Set Ref: APH-2026-NORM
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Note: Automated rule validations represent advisory checks evaluated against Approval Process Handbook norms.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-2.5 px-4">Configured Requirement</th>
                    <th className="py-2.5 px-4">Submitted Evidence</th>
                    <th className="py-2.5 px-4">Expected Condition</th>
                    <th className="py-2.5 px-4">Validation Status</th>
                    <th className="py-2.5 px-4">Regulatory Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {complianceRules.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white max-w-xs">
                        {r.ruleName}
                        <span className="block text-[10px] text-slate-400 font-mono">
                          Doc: {r.documentRequired}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-700 dark:text-slate-300 max-w-xs">
                        {r.submittedEvidence || 'Submitted in dossier'}
                      </td>
                      <td className="py-3 px-4 text-slate-500 max-w-xs">
                        {r.expectedCondition || r.condition}
                      </td>
                      <td className="py-3 px-4 font-bold font-mono">
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded border ${
                            r.status === 'PASS'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              : r.status === 'FAIL'
                              ? 'bg-rose-50 text-rose-700 border-rose-300'
                              : 'bg-amber-50 text-amber-700 border-amber-300'
                          }`}
                        >
                          {r.status || 'REVIEW'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[11px] text-slate-600 dark:text-slate-400">
                        {r.action || 'Check requirement'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: INFRASTRUCTURE */}
      {activeTab === 'infrastructure' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Infrastructure Visual Intelligence & Architectural Evidence
            </h3>
            <p className="text-xs text-slate-500">
              Simulated computer vision observation on submitted photos, floor plans, and laboratory facilities. (Non-conclusive decision support).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appInfra.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    {item.facilityType}
                  </h4>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
                      item.status === 'VERIFIED'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                        : 'bg-amber-50 text-amber-700 border-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400 font-mono text-[10px] block">Claimed Facility:</span>
                    <span className="font-semibold text-slate-900 dark:text-white">{item.claimText}</span>
                    <span className="block text-slate-500 font-mono text-[11px]">Quantity: {item.claimedQuantityOrArea}</span>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700/60 space-y-1.5">
                    <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                      AI Observation ({item.evidenceCount} {item.evidenceType}):
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{item.aiObservation}"
                    </p>
                  </div>

                  {item.potentialGap && (
                    <div className="text-[11px] text-rose-600 font-mono font-medium">
                      Deficiency Gap: {item.potentialGap}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Recommendation: </strong>
                    {item.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: AI FINDINGS & FORENSICS */}
      {activeTab === 'ai-findings' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              AI Explainability & Document Forensics Panel
            </h3>
            <p className="text-xs text-slate-500">
              Detailed breakdown of preliminary indicators: QR payload analysis, perceptual hash matching, and metadata forensics.
            </p>
          </div>

          <div className="space-y-4">
            {appAnomalies.map((anom) => (
              <div
                key={anom.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                      {anom.anomalyType}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      Confidence: {anom.confidence}%
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold border ${
                      anom.status === 'Active'
                        ? 'bg-amber-50 text-amber-700 border-amber-300'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    }`}
                  >
                    {anom.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <strong className="text-slate-900 dark:text-white">Document: </strong>
                    <span className="text-slate-600 dark:text-slate-300 font-mono">
                      {anom.documentCategory} (Cert: {anom.certificateNumber})
                    </span>
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white block mb-1">Reason:</strong>
                    {anom.reason}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded">
                      <span className="text-slate-400 block text-[10px]">Document OCR Value</span>
                      <span className="text-slate-900 dark:text-white font-bold">{anom.submittedValue}</span>
                    </div>
                    <div className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded">
                      <span className="text-slate-400 block text-[10px]">QR / Cross-Ref Value</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold">{anom.expectedOrCounterValue}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Recommended Action: </strong>
                    {anom.recommendation}
                  </div>
                </div>

                {/* Officer Resolution Button */}
                {anom.status === 'Active' && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <button
                      onClick={() => resolveAnomaly(anom.id)}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-medium cursor-pointer"
                    >
                      Mark Evaluated with Officer Observation
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: AUDIT TRAIL */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
              Immutable Chronological Audit Trail
            </h3>
            <p className="text-xs text-slate-500">
              Cryptographically timestamped ledger recording every ingestion, OCR extraction, API verification, and human officer interaction
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs divide-y divide-slate-100 dark:divide-slate-800">
            {appAudits.map((event) => (
              <div key={event.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-xs transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                      {event.action}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {event.userOrSystem} ({event.role})
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">
                    {event.timestamp}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {event.result}
                </p>

                <div className="mt-1 text-[10px] font-mono text-slate-400">
                  Ref: {event.reference}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Extracted Fields Modal */}
      {selectedDocForModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
            <div className="bg-slate-900 px-5 py-3 text-white flex items-center justify-between border-b border-slate-800">
              <span className="font-bold text-xs uppercase tracking-wider font-display">
                Extracted Fields: {selectedDocForModal.category}
              </span>
              <button
                onClick={() => setSelectedDocForModal(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto">
              <div className="text-xs text-slate-500 font-mono">
                Source File: {selectedDocForModal.fileName} ({selectedDocForModal.fileSize})
              </div>

              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {selectedDocForModal.extractedFields.map((f, i) => (
                  <div key={i} className="px-3 py-2 flex justify-between items-center">
                    <span className="text-slate-500">{f.label}</span>
                    <span className="font-mono font-medium text-slate-900 dark:text-slate-100">{f.value}</span>
                  </div>
                ))}
              </div>

              {selectedDocForModal.sourceDetails && (
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded text-xs text-slate-600 dark:text-slate-300">
                  <strong className="block text-slate-900 dark:text-white mb-0.5">Verification Source Log:</strong>
                  {selectedDocForModal.sourceDetails}
                </div>
              )}
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/80 px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedDocForModal(null)}
                className="px-3 py-1 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-800 dark:text-slate-100 text-xs rounded font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
