import React, { useState } from 'react';
import {
  X,
  Upload,
  CheckCircle2,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Search,
  Scan,
  Database,
  Layers,
  FileCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DocumentCategory } from '../types';

const PIPELINE_STAGES = [
  'Uploading Secure Stream',
  'Document Classification',
  'OCR & Layout Engine',
  'Field Extraction (Key-Value)',
  'Completeness Validation',
  'Cross-Record Verification',
  'Trusted Source Verification',
  'Document Forensics Completed',
];

const SAMPLE_DOCUMENTS: { name: string; category: DocumentCategory; auth: string; cert: string; size: string }[] = [
  {
    name: 'Renewal_Fire_NOC_AY2026_27.pdf',
    category: 'Fire Safety Certificate',
    auth: 'Delhi Fire Service, Govt. of NCT of Delhi',
    cert: 'FSC/DL/2026/89401-R',
    size: '2.1 MB',
  },
  {
    name: 'Executive_Committee_Intake_Enhancement_Clearance.pdf',
    category: 'Previous EoA',
    auth: 'AICTE Member Secretary Secretariat',
    cert: 'AICTE/AB/2026/INT-120',
    size: '1.4 MB',
  },
  {
    name: 'PWD_Structural_Integrity_Revalidation.pdf',
    category: 'Building Safety Certificate',
    auth: 'Public Works Department Delhi',
    cert: 'PWD/BS/2026/3019',
    size: '3.2 MB',
  },
  {
    name: 'Council_of_Architecture_Campus_Audit.pdf',
    category: 'Infrastructure Certificate',
    auth: 'Registered CoA Architect & Assessor',
    cert: 'COA/INF/2026/094',
    size: '4.8 MB',
  },
];

export const DocumentUploadModal: React.FC = () => {
  const { isUploadOpen, setIsUploadOpen, runSimulatedUpload, selectedApplication } = useApp();
  const [selectedSample, setSelectedSample] = useState(SAMPLE_DOCUMENTS[0]);
  const [customFileName, setCustomFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);

  if (!isUploadOpen) return null;

  const handleStartPipeline = () => {
    setIsProcessing(true);
    setIsComplete(false);
    setCurrentStageIndex(0);

    const interval = setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev >= PIPELINE_STAGES.length - 1) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsComplete(true);
          return prev;
        }
        return prev + 1;
      });
    }, 450);
  };

  const handleCommitDocument = () => {
    runSimulatedUpload({
      category: selectedSample.category,
      fileName: customFileName || selectedSample.name,
      fileSize: selectedSample.size,
      certificateNumber: selectedSample.cert,
      issuingAuthority: selectedSample.auth,
    });
    setIsUploadOpen(false);
    setIsComplete(false);
    setCurrentStageIndex(-1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center">
              <Upload className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm font-display">Document Intelligence Engine</span>
                <span className="text-[10px] font-mono uppercase bg-blue-900/60 text-blue-200 px-1.5 py-0.5 rounded border border-blue-700/40">
                  OCR & Verification Pipeline
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Ingest & authenticate institutional statutory instrument for {selectedApplication.id}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsUploadOpen(false);
              setIsComplete(false);
              setCurrentStageIndex(-1);
            }}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {!isProcessing && !isComplete ? (
            <>
              {/* Document Selection */}
              <div className="space-y-3">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
                  Select Statutory Document to Ingest:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SAMPLE_DOCUMENTS.map((doc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSample(doc)}
                      className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                        selectedSample.cert === doc.cert
                          ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
                          : 'bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold truncate text-slate-900 dark:text-white">
                          {doc.category}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{doc.size}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate font-mono">{doc.name}</p>
                      <p className="text-[10px] text-blue-600 dark:text-blue-400 truncate mt-1">
                        {doc.auth}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Dropzone Mockup */}
              <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-5 text-center bg-slate-50 dark:bg-slate-800/40">
                <FileText className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {selectedSample.name}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Supported formats: PDF, JPG, PNG (Max 25 MB). Encrypted on upload.
                </p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="text-[11px] font-mono bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    Cert No: {selectedSample.cert}
                  </span>
                </div>
              </div>
            </>
          ) : isProcessing ? (
            /* Animated Pipeline Steps */
            <div className="space-y-4 py-4">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider font-mono">
                  Stage {currentStageIndex + 1} of {PIPELINE_STAGES.length}
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {PIPELINE_STAGES[currentStageIndex]}
                </h4>
                <p className="text-xs text-slate-500">
                  Analyzing semantic structure, municipal letterheads and issuing authority digital records...
                </p>
              </div>

              {/* Progress Steps List */}
              <div className="space-y-2 max-w-md mx-auto pt-2">
                {PIPELINE_STAGES.map((stage, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-xs font-mono transition-all ${
                      idx === currentStageIndex
                        ? 'bg-blue-600 text-white font-semibold shadow-sm scale-102'
                        : idx < currentStageIndex
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : 'text-slate-400 bg-slate-100 dark:bg-slate-800/40'
                    }`}
                  >
                    {idx < currentStageIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : idx === currentStageIndex ? (
                      <Scan className="w-4 h-4 animate-spin text-white shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-300 dark:border-slate-700 shrink-0" />
                    )}
                    <span className="truncate">{stage}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Completed Extracted Fields Screen */
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                    Document Successfully Analyzed & Authenticated
                  </h4>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300 leading-tight">
                    Extraction confidence: 98.4%. Issuing authority API confirms active statutory registration.
                  </p>
                </div>
              </div>

              {/* Extracted Fields Table */}
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <div className="bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Extracted Structured Fields
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  <div className="px-3 py-2 flex justify-between">
                    <span className="text-slate-500">Document Type</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{selectedSample.category}</span>
                  </div>
                  <div className="px-3 py-2 flex justify-between">
                    <span className="text-slate-500">Certificate Number</span>
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">{selectedSample.cert}</span>
                  </div>
                  <div className="px-3 py-2 flex justify-between">
                    <span className="text-slate-500">Issuing Authority</span>
                    <span className="text-slate-800 dark:text-slate-200">{selectedSample.auth}</span>
                  </div>
                  <div className="px-3 py-2 flex justify-between">
                    <span className="text-slate-500">Validity Period</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-medium">Valid until March 2027</span>
                  </div>
                  <div className="px-3 py-2 flex justify-between">
                    <span className="text-slate-500">Institution Match</span>
                    <span className="text-emerald-600 font-medium">Aryabhatta Institute of Technology ✓</span>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 italic">
                Note: Document will be committed to dossier APP-2026-1042 and will automatically trigger audit log and compliance recalculation.
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 dark:bg-slate-800/80 px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <button
            onClick={() => {
              setIsUploadOpen(false);
              setIsComplete(false);
              setCurrentStageIndex(-1);
            }}
            className="px-3 py-1.5 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>

          {!isProcessing && !isComplete && (
            <button
              onClick={handleStartPipeline}
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Run Automated Pipeline</span>
            </button>
          )}

          {isComplete && (
            <button
              onClick={handleCommitDocument}
              className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Commit to Application Dossier</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
