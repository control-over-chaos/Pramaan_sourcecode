import React, { useState } from 'react';
import {
  FileSearch,
  Scan,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Layers,
  Database,
  Search,
  Sliders,
  Maximize2,
  QrCode,
  ShieldCheck,
  Send,
  MessageSquare,
  HelpCircle,
  Clock,
  ArrowRight,
  Eye,
  Check,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DocumentCategory, ExtractedField } from '../types';

export const DocumentIntelligenceView: React.FC = () => {
  const {
    documents,
    setIsUploadOpen,
    setIsRectificationOpen,
    selectedApplication,
    addOfficerNote,
    currentUser,
  } = useApp();

  const [selectedDocId, setSelectedDocId] = useState(documents[0]?.id || '');
  const [highlightedField, setHighlightedField] = useState<string | null>(null);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const activeDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  const DOCUMENT_CATEGORIES: { name: DocumentCategory; description: string; mandatory: boolean }[] = [
    { name: 'Fire Safety Certificate', description: 'NOC issued by state / municipal fire service', mandatory: true },
    { name: 'Building Safety Certificate', description: 'Structural stability by registered PWD / Municipal Engineer', mandatory: true },
    { name: 'Land Document', description: 'Registered title deed / perpetual lease deed >= 30 years', mandatory: true },
    { name: 'Affidavit', description: 'Notarized statutory compliance undertaking in AICTE format', mandatory: true },
    { name: 'NOC', description: 'State Government NOC for technical education programs', mandatory: true },
    { name: 'Accreditation Certificate', description: 'NBA or NAAC valid accreditation notifications', mandatory: false },
    { name: 'Faculty Document', description: 'Cadre roster with Aadhaar-linked unique faculty IDs', mandatory: true },
    { name: 'Occupancy Certificate', description: 'Sanctioned built-up area and completion certificate', mandatory: true },
    { name: 'University Affiliation', description: 'Annual affiliation order issued by recognized affiliating university', mandatory: true },
    { name: 'Financial Document', description: 'Audited balance sheet with chartered accountant UDIN', mandatory: true },
    { name: 'Previous EoA', description: 'Prior year AICTE sanction letter for baseline intake verification', mandatory: true },
    { name: 'Infrastructure Certificate', description: 'Architect certified carpet area & barrier-free access', mandatory: true },
  ];

  const handleSaveNote = () => {
    if (!newNoteText.trim()) return;
    addOfficerNote({
      applicationId: selectedApplication.id,
      authorName: currentUser ? currentUser.name : 'Dr. Rajeshwar Pant',
      authorRole: currentUser ? currentUser.designation : 'Senior Scrutiny Officer',
      noteText: `[${activeDoc.category}] ${newNoteText}`,
      noteType: 'Internal Scrutiny Note',
    });
    setNewNoteText('');
    setIsAddingNote(false);
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 3000);
  };

  return (
    <div className="space-y-5">
      {/* View Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              AI Multi-Modal OCR & Document Lab
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Split-Screen Evidence Inspector</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Document Review & Evidence Triangulation
          </h1>
          <p className="text-xs text-slate-500">
            Compare visual certificate layouts side-by-side with extracted entities and cryptographic validity checks
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRectificationOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Request Clarification</span>
          </button>

          <button
            onClick={() => setIsUploadOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Launch Pipeline Simulator</span>
          </button>
        </div>
      </div>

      {noteSavedFeedback && (
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-lg text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Officer scrutiny note recorded in dossier audit trail.</span>
        </div>
      )}

      {/* Document Selector Ribbon */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-3 shadow-2xs space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-display">
            Submitted Statutory Instruments ({documents.length})
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            Select an instrument to review side-by-side
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {documents.map((doc) => (
            <button
              key={doc.id}
              onClick={() => {
                setSelectedDocId(doc.id);
                setHighlightedField(null);
              }}
              className={`px-3 py-1.5 rounded-lg border text-left shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
                selectedDocId === doc.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-2xs font-semibold'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <div className="leading-tight">
                <span className="block truncate max-w-[140px] text-[11px] font-medium">{doc.category}</span>
                <span className={`text-[10px] font-mono block ${selectedDocId === doc.id ? 'text-blue-100' : 'text-slate-400'}`}>
                  {doc.verificationStatus}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Split-View: Left = Visual Document Preview with Coordinate Highlights, Right = Key-Value Entities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Visual Document Representation with Interactive Evidence Highlights (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider font-display">
                Visual Instrument Preview & Coordinate Map
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">
              Interactive Bounding Regions
            </span>
          </div>

          {/* Visual Document Layout Container */}
          <div className="relative border-2 border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50/50 dark:bg-slate-950/40 p-4 sm:p-6 shadow-inner space-y-4 min-h-[500px]">
            {/* Certificate Header Stamp */}
            <div
              onClick={() => setHighlightedField('Authority')}
              className={`p-3 rounded-lg border-2 transition-all cursor-pointer text-center space-y-0.5 ${
                highlightedField === 'Authority'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-400'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 mx-auto mb-1 flex items-center justify-center font-bold text-[10px] text-slate-600">
                GOV
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {activeDoc.issuingAuthority || 'Authorized Statutory Issuing Authority'}
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                Official Compliance & Safety Scrutiny Certificate
              </p>
              <span className="text-[9px] font-mono text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                [OCR Region: Issuing Authority Header]
              </span>
            </div>

            {/* Bounding Box: Certificate Reference Number */}
            <div
              onClick={() => setHighlightedField('Certificate Number')}
              className={`p-2.5 rounded-lg border-2 transition-all cursor-pointer flex items-center justify-between ${
                highlightedField === 'Certificate Number'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-400'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
              }`}
            >
              <span className="text-[10px] uppercase font-mono text-slate-500">
                Registration / Serial Number:
              </span>
              <span className="font-mono font-bold text-xs text-blue-600 dark:text-blue-400">
                {activeDoc.certificateNumber || 'DFS/ND/2026/48291'}
              </span>
            </div>

            {/* Bounding Box: Institution / Entity Details */}
            <div
              onClick={() => setHighlightedField('Institution Name')}
              className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-1 ${
                highlightedField === 'Institution Name'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-400'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
              }`}
            >
              <span className="text-[10px] uppercase font-mono text-slate-500 block">
                Certified Institutional Entity:
              </span>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {selectedApplication.institutionName}
              </p>
              <p className="text-[10px] text-slate-500 font-mono">
                Premises: Sector 14, Institutional Area · Region: {selectedApplication.state}
              </p>
            </div>

            {/* Bounding Box: Validity Dates & Status (Alert if Expired!) */}
            <div
              onClick={() => setHighlightedField('Validity Period')}
              className={`p-3 rounded-lg border-2 transition-all cursor-pointer space-y-1 ${
                highlightedField === 'Validity Period'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-400'
                  : activeDoc.verificationStatus === 'EXPIRED'
                  ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/30'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-slate-500">
                  Validity Period & Effective Dates:
                </span>
                {activeDoc.verificationStatus === 'EXPIRED' && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-rose-100 text-rose-700 font-bold uppercase">
                    Expired
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block">Date of Issue:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {activeDoc.issueDate || '12 March 2023'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Date of Expiry:</span>
                  <span
                    className={`font-bold ${
                      activeDoc.verificationStatus === 'EXPIRED' ? 'text-rose-600' : 'text-emerald-600'
                    }`}
                  >
                    {activeDoc.expiryDate || '11 March 2026 (EXPIRED)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bounding Box: QR Code & Cryptographic Stamp Region */}
            <div
              onClick={() => setHighlightedField('QR / Signature')}
              className={`p-3 rounded-lg border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                highlightedField === 'QR / Signature'
                  ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 ring-2 ring-blue-400'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-mono text-slate-500 block">
                  Digital Signatures & Authenticity Stamp
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Chief Fire Officer / Authorized Signatory
                </p>
                <span className="text-[10px] font-mono text-slate-400 block">
                  SHA-256 Digest: 8f4a...291c · Validated
                </span>
              </div>

              <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded flex flex-col items-center justify-center shrink-0">
                <QrCode className="w-8 h-8 text-slate-700 dark:text-slate-300" />
                <span className="text-[8px] font-mono text-slate-500 mt-0.5">QR Verified</span>
              </div>
            </div>

            {/* Watermark Notice */}
            <div className="text-center text-[10px] text-slate-400 font-mono pt-2">
              Source file: {activeDoc.fileName} · Format: {activeDoc.fileFormat} ({activeDoc.fileSize})
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Extracted Fields, Verification Details, and Actions (6 cols) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-blue-600 dark:text-blue-400 font-bold block">
                OCR Extracted Key-Value Entities
              </span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {activeDoc.category}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500">
                Confidence: <strong className="text-emerald-600 font-bold">{activeDoc.extractionConfidence}%</strong>
              </span>
            </div>
          </div>

          {/* Forensic Callout if Expired or Discrepant */}
          {activeDoc.verificationStatus === 'EXPIRED' && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-900/60 rounded-lg space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-rose-800 dark:text-rose-200 font-bold uppercase text-[11px]">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>Statutory Deficiency: Certificate Has Expired</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                The submitted Delhi Fire Service NOC expired on 11 March 2026. A current valid certificate or renewal challan is mandatory under AICTE Approval Process Handbook (APH 2026-27).
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => setIsRectificationOpen(true)}
                  className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded text-[11px] font-semibold cursor-pointer"
                >
                  Issue Deficiency Notice
                </button>
              </div>
            </div>
          )}

          {/* Key-Value Fields with Interactive Highlighting */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Extracted Fields (Click to locate on left):
              </span>
              {highlightedField && (
                <button
                  onClick={() => setHighlightedField(null)}
                  className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Clear highlight
                </button>
              )}
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {activeDoc.extractedFields.map((field, idx) => {
                const isSelected = highlightedField === field.label;
                return (
                  <div
                    key={idx}
                    onClick={() => setHighlightedField(field.label)}
                    className={`px-4 py-2.5 flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/50 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="text-slate-700 dark:text-slate-300">{field.label}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-slate-900 dark:text-white text-right">
                        {field.value}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                        {field.confidence}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trusted Source Verification Link */}
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-lg border border-slate-200 dark:border-slate-700/60 text-xs space-y-1">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-semibold block">
              Trusted Source Gateway Link:
            </span>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {activeDoc.verificationSource}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {activeDoc.verificationTimestamp || 'Verified on Ingestion'}
              </span>
            </div>
            {activeDoc.sourceDetails && (
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                {activeDoc.sourceDetails}
              </p>
            )}
          </div>

          {/* Officer Scrutiny Note Box */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                <span>Officer Note on this Instrument</span>
              </span>
              {!isAddingNote && (
                <button
                  onClick={() => setIsAddingNote(true)}
                  className="text-[11px] text-blue-600 dark:text-blue-400 font-medium hover:underline cursor-pointer"
                >
                  + Add Note
                </button>
              )}
            </div>

            {isAddingNote ? (
              <div className="space-y-2 pt-1">
                <textarea
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder={`Record official observation regarding ${activeDoc.category}...`}
                  rows={2}
                  className="w-full p-2 text-xs rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setIsAddingNote(false)}
                    className="px-2.5 py-1 text-slate-500 hover:text-slate-700 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveNote}
                    disabled={!newNoteText.trim()}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded text-xs font-medium cursor-pointer"
                  >
                    Save Note to Dossier
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500">
                No custom note added yet. Click "+ Add Note" to record official observations into the immutable case trail.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

