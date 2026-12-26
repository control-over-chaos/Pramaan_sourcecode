import React from 'react';
import {
  X,
  Printer,
  Download,
  ShieldCheck,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Building,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ValidationReportModal: React.FC = () => {
  const { isReportOpen, setIsReportOpen, selectedApplication, selectedInstitution, documents, crossVerifications, complianceRules, anomalies } = useApp();

  if (!isReportOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white text-slate-900 border border-slate-200 rounded-xl shadow-2xl max-w-4xl w-full h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Top Control Bar (Hidden when printing) */}
        <div className="bg-slate-900 px-6 py-3 text-white flex items-center justify-between no-print border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <span className="font-bold text-xs uppercase tracking-wider font-display">
              Official Validation Dossier Preview (Printable PDF)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={() => setIsReportOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Report Document Body */}
        <div className="flex-1 overflow-y-auto p-8 font-sans max-w-3xl mx-auto space-y-6 text-xs leading-relaxed">
          {/* Official Letterhead */}
          <div className="text-center border-b-2 border-slate-900 pb-4 space-y-2">
            <div className="flex items-center justify-center gap-3">
              <div className="h-12 px-2 py-1 bg-white rounded border border-slate-300 inline-flex items-center justify-center shadow-xs">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-10-24_at_18.54.42_09f32836.jpeg"
                  alt="PRAMAAN"
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-[11px] font-semibold tracking-wider text-slate-700 uppercase">
              Government of India · Ministry of Education
            </p>
            <h1 className="text-base font-bold tracking-tight text-slate-950 uppercase font-display">
              All India Council for Technical Education (AICTE)
            </h1>
            <p className="text-[11px] text-slate-600">
              Nelson Mandela Marg, Vasant Kunj, New Delhi - 110070 · aicte-india.org
            </p>
            <div className="inline-block px-3 py-0.5 mt-1 bg-slate-100 border border-slate-300 rounded font-mono text-[10px] font-bold uppercase tracking-wider">
              PRAMAAN Institutional Verification & Regulatory Compliance Dossier (AY 2026-27)
            </div>
            <p className="text-[10px] text-slate-500 font-sans italic">
              प्रमाण से विश्वास। · Trust, Backed by Proof.
            </p>
          </div>

          {/* Dossier Metadata Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded border border-slate-200 font-mono text-[11px]">
            <div>
              <span className="text-slate-500 block text-[10px]">APPLICATION ID</span>
              <span className="font-bold text-slate-900">{selectedApplication.id}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">AICTE INST ID</span>
              <span className="font-bold text-slate-900">{selectedApplication.aicteId}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">DOSSIER CATEGORY</span>
              <span className="font-bold text-slate-900">{selectedApplication.category}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">SCRUTINY DATE</span>
              <span className="font-bold text-slate-900">23 October 2026</span>
            </div>
          </div>

          {/* Institution Summary Block */}
          <div className="border border-slate-200 rounded p-4 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
              1. Institutional Profile & Statutory Parameters
            </h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-700">
              <div><strong className="text-slate-900">Institution:</strong> {selectedInstitution.name}</div>
              <div><strong className="text-slate-900">Established:</strong> {selectedInstitution.establishedYear}</div>
              <div><strong className="text-slate-900">Campus Address:</strong> {selectedInstitution.address}</div>
              <div><strong className="text-slate-900">State / Region:</strong> {selectedInstitution.state} (North-West)</div>
              <div><strong className="text-slate-900">Approved Intake (Previous):</strong> 60 Seats</div>
              <div><strong className="text-slate-900">Claimed Intake (Proposal):</strong> {selectedInstitution.intakeTotal} Seats</div>
            </div>
          </div>

          {/* Preliminary Validation Status Matrix */}
          <div className="border border-slate-200 rounded p-4 space-y-3">
            <div className="flex items-center justify-between border-b pb-1">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                2. Automated Verification & Completeness Summary
              </h2>
              <span className="font-mono text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                Human Scrutiny Required
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
              <div className="p-2 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Completeness</span>
                <span className="font-bold text-sm text-slate-900">{selectedApplication.validationProgress}%</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Verified Docs</span>
                <span className="font-bold text-sm text-emerald-700">{selectedApplication.documentsVerifiedCount}/{selectedApplication.documentsSubmittedCount}</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Mismatches</span>
                <span className="font-bold text-sm text-rose-700">{selectedApplication.crossRecordMismatchesCount}</span>
              </div>
              <div className="p-2 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 block">EVC Inspection</span>
                <span className="font-bold text-sm text-amber-700">Recommended</span>
              </div>
            </div>
          </div>

          {/* Key Findings Requiring Officer Action */}
          <div className="border border-slate-200 rounded p-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
              3. Evidence-Linked Advisory Findings
            </h2>

            <div className="space-y-2">
              <div className="p-2.5 bg-rose-50/70 border border-rose-200 rounded text-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-900 text-xs">Finding 1: Fire Safety Certificate Expired</span>
                  <span className="font-mono text-[10px] text-rose-700 font-semibold">RULE-01 (FAIL)</span>
                </div>
                <p className="text-[11px] text-slate-700">
                  Document FSC/DL/2026/48291 issued by Delhi Fire Service expired on 11 March 2026. Lapsed prior to application submission date.
                </p>
                <p className="text-[10px] font-mono text-slate-500">
                  Statutory Rule: Mandatory valid NOC under AICTE Approval Process Regulations.
                </p>
              </div>

              <div className="p-2.5 bg-rose-50/70 border border-rose-200 rounded text-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-900 text-xs">Finding 2: Approved Intake Mismatch Detected</span>
                  <span className="font-mono text-[10px] text-rose-700 font-semibold">CV-01 (MISMATCH)</span>
                </div>
                <p className="text-[11px] text-slate-700">
                  Current proposal claims 120 seats, while previous AICTE approval letter (F.No. North-West/1-3829104811/2025/EOA) authorized 60 seats. No separate Executive Committee clearance order detected.
                </p>
              </div>

              <div className="p-2.5 bg-amber-50/70 border border-amber-200 rounded text-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-900 text-xs">Finding 3: Infrastructure Photographic Coverage Insufficient</span>
                  <span className="font-mono text-[10px] text-amber-700 font-semibold">INFRA-01 (REVIEW)</span>
                </div>
                <p className="text-[11px] text-slate-700">
                  Institution submitted 4 photographs for Computer Laboratory. Visual evidence is insufficient to independently confirm claimed 60 systems. Expert Visit Committee inspection recommended.
                </p>
              </div>
            </div>
          </div>

          {/* Document Verification Table */}
          <div className="border border-slate-200 rounded p-4 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-1">
              4. Ingested Statutory Instruments & Trusted-Source Authentication
            </h2>
            <table className="w-full text-left font-mono text-[10px] border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1">Document Type</th>
                  <th className="py-1">Certificate #</th>
                  <th className="py-1">Source</th>
                  <th className="py-1">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documents.slice(0, 7).map((doc) => (
                  <tr key={doc.id}>
                    <td className="py-1 font-sans text-slate-800">{doc.category}</td>
                    <td className="py-1">{doc.certificateNumber || 'N/A'}</td>
                    <td className="py-1">{doc.verificationSource}</td>
                    <td className="py-1 font-semibold">
                      {doc.verificationStatus === 'VERIFIED' ? (
                        <span className="text-emerald-700">VERIFIED</span>
                      ) : doc.verificationStatus === 'EXPIRED' ? (
                        <span className="text-rose-700">EXPIRED</span>
                      ) : (
                        <span className="text-amber-700">{doc.verificationStatus}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Statutory Governance & Human-in-the-Loop Sign-off */}
          <div className="border-2 border-slate-300 rounded p-4 bg-slate-50/50 space-y-3">
            <div className="flex items-center gap-2 text-slate-900 font-bold uppercase text-[11px]">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              <span>Mandatory Statutory Disclaimer & Human Decision Authority</span>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed italic">
              "PRAMAAN is an automated institutional verification and regulatory compliance intelligence platform developed for the AICTE approval ecosystem. AI algorithms do not possess statutory authority to approve, reject, or alter institutional approvals. All discrepancies identified herein constitute advisory preliminary scrutiny alerts. The final regulatory decision resides solely with competent AICTE authorities pursuant to the AICTE Act 1987."
            </p>

            <div className="pt-4 grid grid-cols-2 gap-8 border-t border-slate-200 text-center">
              <div>
                <div className="border-b border-slate-400 w-48 mx-auto pb-4">
                  <span className="font-mono text-[10px] text-slate-400">[Digital Verification Token]</span>
                </div>
                <span className="block mt-1 font-semibold text-slate-800">Scrutiny Officer (AICTE)</span>
                <span className="text-[10px] text-slate-500 font-mono">Dr. Rajeshwar Pant</span>
              </div>
              <div>
                <div className="border-b border-slate-400 w-48 mx-auto pb-4">
                  <span className="font-mono text-[10px] text-slate-400">[Official Seal]</span>
                </div>
                <span className="block mt-1 font-semibold text-slate-800">Member Secretary / Approving Authority</span>
                <span className="text-[10px] text-slate-500 font-mono">Bureau of Approval, AICTE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
