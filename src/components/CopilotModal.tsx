import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  Send,
  MessageSquare,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  FileCheck,
  Shield,
  Layers,
  ArrowRight,
  FolderOpen,
  PanelRightClose,
  Maximize2,
  Minimize2,
  ExternalLink,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: string[];
  actionLink?: {
    label: string;
    view: string;
    applicationId?: string;
  };
  draftNotice?: {
    title: string;
    body: string;
    actionType: string;
  };
}

export const CopilotModal: React.FC = () => {
  const {
    isCopilotOpen,
    setIsCopilotOpen,
    isSahayakDrawer,
    setIsSahayakDrawer,
    selectedApplication,
    hasSelectedApplication,
    openApplication,
    applications,
    crossVerifications,
    currentUser,
    setIsRectificationOpen,
    addAuditEvent,
  } = useApp();

  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [confirmedDraftId, setConfirmedDraftId] = useState<string | null>(null);

  // Dynamic preset chips based on active context
  const presetQueries = hasSelectedApplication
    ? [
        'Why was this application flagged?',
        'Which certificate has expired?',
        'Show intake inconsistencies.',
        'Which documents are missing or unverified?',
        'Why is inspection recommended?',
        'Draft deficiency notice for Fire NOC.',
      ]
    : [
        'Show my high-attention applications.',
        'Which cases are waiting for clarification?',
        'What should I review first today?',
        'Which source verifications are pending?',
        'Summarize my workload.',
      ];

  // Initialize contextual greeting when modal opens or context switches
  useEffect(() => {
    if (isCopilotOpen) {
      const officerGreeting = currentUser ? currentUser.name : 'Officer';
      const initialText = hasSelectedApplication
        ? `Good day, ${officerGreeting}. I am Sahayak, PRAMAAN's embedded regulatory intelligence assistant for ${selectedApplication.institutionName} (${selectedApplication.id}).\n\nAICTE Statutory Mandate: All outputs are advisory decision-support insights. Final determinations remain solely with authorized officers.\n\nHow may I assist your scrutiny of this case file?`
        : `Good day, ${officerGreeting}. I am Sahayak, PRAMAAN's regulatory assistant for your Officer Workspace.\n\nJurisdiction summary: ${applications.length} assigned applications. 2 marked Critical Review, 2 marked High Attention, and 3 awaiting preliminary scrutiny.\n\nAICTE Statutory Mandate: All outputs are advisory. How may I assist your scrutiny triage today?`;

      setMessages([
        {
          id: 'init-msg',
          sender: 'assistant',
          text: initialText,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST',
        },
      ]);
    }
  }, [isCopilotOpen, hasSelectedApplication, selectedApplication.id]);

  if (!isCopilotOpen) return null;

  const handleSend = (textToSend?: string) => {
    const question = textToSend || query;
    if (!question.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST',
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      let citations: string[] = [];
      let actionLink: ChatMessage['actionLink'] = undefined;
      let draftNotice: ChatMessage['draftNotice'] = undefined;
      const q = question.toLowerCase();

      // CASE 1: WORKSPACE CONTEXT (No application open)
      if (!hasSelectedApplication) {
        if (q.includes('high') || q.includes('attention') || q.includes('critical')) {
          reply = `Here are the applications in your jurisdiction requiring priority regulatory attention:\n\n1. APP-2026-1042 — Aryabhatta Institute of Technology (High Attention)\n   • Deficiencies: Fire safety certificate expired (11 March 2026), 60-seat approved intake mismatch, and computer lab workstation density deficit.\n\n2. APP-2026-1087 — Bhaskaracharya Institute of Technology (Critical Review)\n   • Deficiencies: Municipal fire NOC under investigation; statutory deficiency notice issued to Registrar.\n\n3. APP-2026-1094 — Ramanujan College of Engineering (Critical Review)\n   • Deficiencies: Perceptual duplicate floor plan detected against sister campus docket.`;
          citations = ['PRAMAAN Scrutiny Attention Ledger', 'AICTE Annual Approval Matrix 2026-27'];
          actionLink = {
            label: 'Open Priority Case APP-2026-1042',
            view: 'application-detail',
            applicationId: 'APP-2026-1042',
          };
        } else if (q.includes('clarification') || q.includes('deficiency') || q.includes('waiting')) {
          reply = `Two applications have active deficiency rectifications under evaluation:\n\n• APP-2026-1087 (Bhaskaracharya Inst): Replacement municipal fire certificate received from institutional registrar. Awaiting officer re-validation.\n• APP-2026-1042 (Aryabhatta Inst): Deficiency notice prepared regarding expired Fire NOC; pending final officer dispatch or replacement filing.\n\nRecommendation: Review the clarification response for APP-2026-1087 first to clear their compliance hold.`;
          citations = ['Rectification Queue', 'Bureau of Approval Dispatch Log'];
          actionLink = {
            label: 'Review Rectification Docket (APP-2026-1087)',
            view: 'application-detail',
            applicationId: 'APP-2026-1087',
          };
        } else if (q.includes('first') || q.includes('priority') || q.includes('today')) {
          reply = `Recommended Daily Scrutiny Sequence:\n\n1. Priority 1: APP-2026-1042 (Aryabhatta Institute) — Complete preliminary document scrutiny. Key action: Confirm whether institution has obtained a renewed Fire Safety NOC.\n2. Priority 2: APP-2026-1087 — Validate the newly uploaded Fire NOC against Delhi Fire Service records.\n3. Priority 3: Clear the 3 standard low-attention applications that have verified digital signatures.`;
          citations = ['AICTE Approval Process Handbook (APH 2026-27)', 'Officer Case Queue'];
          actionLink = {
            label: 'Inspect Aryabhatta Institute (APP-2026-1042)',
            view: 'application-detail',
            applicationId: 'APP-2026-1042',
          };
        } else if (q.includes('source') || q.includes('pending') || q.includes('verification')) {
          reply = `Status of Trusted Source External Checks:\n\n• DigiLocker Land Deeds: 8 of 8 perpetual lease documents verified successfully.\n• State Fire Master APIs: 1 expired certificate flagged (APP-2026-1042), 1 awaiting municipal portal response (APP-2026-1102).\n• PKI / DSC Signature Chains: 11 of 12 statutory affidavits verified with valid digital signatures.\n\nOverall Trusted Source verification rate stands at 81.1% across all 12 active dossiers.`;
          citations = ['Trusted Source Gateway Hub', 'National Academic Depository & DigiLocker Feed'];
        } else {
          reply = `Workload Summary for ${currentUser ? currentUser.name : 'Scrutiny Officer'}:\n\n• Total Assigned Dossiers: 12 technical institutions\n• Preliminary Scrutiny in Progress: 3 dossiers\n• Awaiting Source Verification: 3 dossiers\n• Deficiency Notices Issued: 2 institutions\n• Recommended for Physical Inspection (EVC): 1 institution (Aryabhatta Inst)\n• Clean / Ready for Clearance: 3 institutions\n\nSelect an application from the table to inspect specific documents and evidence.`;
          citations = ['PRAMAAN Executive Caseload Index'];
        }
      } else {
        // CASE 2: APPLICATION CONTEXT (e.g. APP-2026-1042)
        if (q.includes('flagged') || q.includes('why') || q.includes('reason')) {
          reply = `Three statutory matters require your attention for ${selectedApplication.institutionName} (${selectedApplication.id}):\n\n1. Expired Fire Safety Certificate: Submitted Delhi Fire Service NOC expired on 11 March 2026 (~7 months prior to submission).\n2. Approved Intake Discrepancy: Institution claims 120 seats for B.Tech Computer Science, whereas previous AICTE approval letter records 60 sanctioned seats without accompanying state sanction order.\n3. Infrastructure Workstation Deficit: Photographic evidence shows ~24 visible workstations, below the 60 required systems under AICTE norms for requested intake.`;
          citations = ['Delhi_Fire_Service_NOC_2026.pdf', 'AICTE Historic Master Approval 2025-26', 'Computer Lab Photographic Docket'];
          actionLink = {
            label: 'View OCR Evidence for Fire Safety Certificate',
            view: 'document-intelligence',
            applicationId: selectedApplication.id,
          };
        } else if (q.includes('draft') || q.includes('notice')) {
          reply = `I have prepared a formal statutory deficiency draft for your review. In accordance with AICTE policy, please verify and confirm before dispatch to the institutional applicant:`;
          citations = ['APH Chapter 2, Clause 2.4'];
          draftNotice = {
            title: 'Statutory Deficiency Notice: Expired Fire Safety NOC',
            body: `To the Registrar / Principal, Aryabhatta Institute of Technology:\n\nDuring statutory scrutiny of Application ${selectedApplication.id}, the Delhi Fire Service NOC (Ref: FSC/DL/2026/48291) was found to have expired on 11 March 2026. Under AICTE Approval Process Handbook norms, a currently valid certificate or official renewal challan is mandatory for consideration of Extension of Approval (EoA).\n\nYou are directed to upload a valid renewed Fire Safety Certificate within 7 calendar days.`,
            actionType: 'Issue Deficiency Notice',
          };
        } else if (q.includes('fire') || q.includes('certificate') || q.includes('expired')) {
          reply = `Fire Safety Certificate Details for ${selectedApplication.id}:\n\n• Document Category: Fire Safety Certificate\n• Issuing Authority: Delhi Fire Service Headquarters\n• Certificate Number: FSC/DL/2026/48291\n• Issue Date: 12 March 2023\n• Expiry Date: 11 March 2026 (EXPIRED)\n• External Check: Confirmed expired against State Fire Authority master records.\n\nRecommendation: Life safety norms require a currently valid Fire NOC. Issue a statutory deficiency notice requesting an active renewal certificate.`;
          citations = ['Delhi Fire Service Portal Master', 'APH Norm Chapter 2, Clause 2.4'];
          actionLink = {
            label: 'Inspect Visual Document in OCR Split-View',
            view: 'document-intelligence',
            applicationId: selectedApplication.id,
          };
        } else if (q.includes('intake') || q.includes('seat')) {
          const cv = crossVerifications.find((c) => c.fieldName.includes('Intake')) || crossVerifications[0];
          reply = `Sanctioned Intake Cross-Record Comparison:\n\n• Current Application Proposal: ${cv.currentApplicationValue} seats (B.Tech Computer Science & Engineering)\n• Uploaded Institutional Proposal: ${cv.uploadedDocumentValue} seats\n• Previous AICTE Authorized Master: ${cv.previousAicteRecordValue} seats\n\nFinding: Approved intake entered in this application is 120 seats, while the previous institutional record shows 60 seats. Please verify whether an approved intake enhancement sanction exists from the competent state authority.`;
          citations = ['Approval Letter F.No. North-West/1-3829104811/2025/EOA', 'Institutional Self-Disclosure Docket'];
          actionLink = {
            label: 'View 3-Way Cross-Verification Record',
            view: 'verification-hub',
            applicationId: selectedApplication.id,
          };
        } else if (q.includes('missing') || q.includes('unverified') || q.includes('document')) {
          reply = `Document Status for ${selectedApplication.institutionName}:\n\n• Submitted: 11 of 12 statutory instruments\n• Authenticated: 8 documents verified with valid authorities\n• Expired: 1 document (Fire Safety Certificate)\n• Discrepancy / Typo: 1 document (Building Safety Certificate QR code payload BSC-2026-9281)\n• External Check Pending: 1 document (Campus Infrastructure Certificate awaiting architect CoA authentication)\n• Missing: Formal government intake enhancement sanction order.`;
          citations = ['PRAMAAN Document Intelligence Ledger', 'Trusted Source Verification Hub'];
          actionLink = {
            label: 'Open Document Intelligence Engine',
            view: 'document-intelligence',
            applicationId: selectedApplication.id,
          };
        } else if (q.includes('inspection') || q.includes('evc')) {
          reply = `Expert Visit Committee (EVC) Physical Inspection is recommended for two statutory reasons:\n\n1. Laboratory Capacity Verification: Photographic evidence indicates ~24 workstations, whereas 60 workstations are mandated for the requested 120 intake.\n2. Built-Up Area Expansion: Institution reports 14,850 sq. m. versus 14,200 sq. m. in 2024 records (+650 sq. m. 4th floor addition). Physical inspection is recommended to verify actual possession and ready-to-use status.`;
          citations = ['Infrastructure Review Module', 'Municipal Corporation Sanction Plan'];
          actionLink = {
            label: 'Review Infrastructure Evidence & Photos',
            view: 'infrastructure',
            applicationId: selectedApplication.id,
          };
        } else {
          reply = `Scrutiny Summary for ${selectedApplication.institutionName} (${selectedApplication.id}):\n\n• Application Category: ${selectedApplication.category}\n• Dossier Completeness: ${selectedApplication.validationProgress}% (${selectedApplication.documentsSubmittedCount}/${selectedApplication.documentsRequiredCount} documents)\n• Compliance Score: ${selectedApplication.complianceScore}/100\n• Priority Tier: ${selectedApplication.attentionLevel}\n• Key Observations: Expired Fire NOC, 60-seat intake mismatch, and infrastructure evidence gap.\n\nAll AI findings are advisory decision-support outputs. Final determinations rest with authorized AICTE officials.`;
          citations = ['PRAMAAN Institutional Dossier APP-2026-1042'];
        }
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST',
        citations,
        actionLink,
        draftNotice,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 350);
  };

  const handleConfirmDraft = (draft: ChatMessage['draftNotice']) => {
    if (!draft) return;
    setConfirmedDraftId('confirmed');
    setIsRectificationOpen(true);
    addAuditEvent(
      'Deficiency Notice Draft Approved',
      `Officer approved Sahayak draft for application ${selectedApplication.id}: "${draft.title}"`,
      selectedApplication.id
    );
  };

  return (
    <div
      className={
        isSahayakDrawer
          ? 'fixed top-0 right-0 bottom-0 w-96 md:w-[420px] z-50 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col text-slate-900 dark:text-slate-100 animate-in slide-in-from-right duration-200'
          : 'fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4'
      }
    >
      <div
        className={
          isSahayakDrawer
            ? 'flex-1 flex flex-col overflow-hidden w-full h-full'
            : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-2xl w-full h-[620px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 text-slate-900 dark:text-slate-100'
        }
      >
        {/* Header */}
        <div className="bg-slate-900 px-4 sm:px-5 py-3 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm font-display">Sahayak — AI Assistance</span>
                <span className="text-[10px] font-mono uppercase bg-blue-900/60 text-blue-200 px-1.5 py-0.5 rounded border border-blue-700/40">
                  {hasSelectedApplication ? 'Case Context' : 'Workspace Context'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1">
                {hasSelectedApplication
                  ? `Advisory intelligence for ${selectedApplication.id} (${selectedApplication.institutionName})`
                  : `Regulatory intelligence for ${currentUser ? currentUser.name : 'Scrutiny Officer'} Workspace`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Toggle between Drawer mode and Center Modal mode */}
            <button
              onClick={() => setIsSahayakDrawer(!isSahayakDrawer)}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              title={isSahayakDrawer ? 'Switch to centered modal' : 'Dock to right drawer'}
            >
              {isSahayakDrawer ? <Maximize2 className="w-4 h-4" /> : <PanelRightClose className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsCopilotOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              title="Close Sahayak"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Advisory Principle Notice Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2 border-b border-amber-200 dark:border-amber-900/60 flex items-center gap-2 text-[11px] text-amber-800 dark:text-amber-200 shrink-0">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
          <span className="leading-tight">
            Statutory Notice: Sahayak outputs are decision-support insights only. Final regulatory determinations rest exclusively with authorized AICTE officials.
          </span>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[90%] rounded-lg px-4 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-700'
                }`}
              >
                {msg.text}
              </div>

              {/* Action Link if provided */}
              {msg.actionLink && (
                <div className="mt-2">
                  <button
                    onClick={() => {
                      if (msg.actionLink?.applicationId) {
                        openApplication(msg.actionLink.applicationId, msg.actionLink.view);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-semibold hover:bg-blue-100 transition-colors cursor-pointer shadow-2xs"
                  >
                    <span>{msg.actionLink.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              )}

              {/* Action Draft Notice with Human Officer Confirmation */}
              {msg.draftNotice && (
                <div className="mt-2.5 p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-900/60 max-w-[90%] space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
                    <FileText className="w-4 h-4 text-amber-600" />
                    <span>{msg.draftNotice.title}</span>
                  </div>
                  <div className="p-2.5 bg-white dark:bg-slate-900 rounded border border-amber-200 dark:border-amber-900/60 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200">
                    {msg.draftNotice.body}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-slate-500 font-mono">
                      Requires human officer concurrence
                    </span>
                    <button
                      onClick={() => handleConfirmDraft(msg.draftNotice)}
                      className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[11px] font-semibold cursor-pointer shadow-2xs flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Confirm & Open Notice Form</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Citations if available */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-1 flex items-center gap-1.5 flex-wrap text-[10px] text-slate-500 font-mono">
                  <span>Reference:</span>
                  {msg.citations.map((c, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              <span className="text-[10px] text-slate-400 font-mono mt-1">{msg.timestamp}</span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-spin" />
              <span>Sahayak is analyzing regulatory records...</span>
            </div>
          )}
        </div>

        {/* Preset Query Chips */}
        <div className="p-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 space-y-1.5 shrink-0">
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>Suggested Inquiries ({hasSelectedApplication ? 'Case Specific' : 'Workspace'}):</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {presetQueries.map((pq, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(pq)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 whitespace-nowrap text-[11px] transition-colors cursor-pointer shrink-0"
              >
                {pq}
              </button>
            ))}
          </div>
        </div>

        {/* Query Input Box */}
        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              hasSelectedApplication
                ? `Ask Sahayak about ${selectedApplication.id} documents, norms, or anomalies...`
                : 'Ask Sahayak about your assigned workload, verifications, or priorities...'
            }
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={!query.trim()}
            className="p-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

