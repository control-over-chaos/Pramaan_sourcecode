import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  RefreshCw,
  Search,
  ExternalLink,
  ShieldCheck,
  QrCode,
  Key,
  Layers,
  Database,
  Server,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DocVerificationStatus } from '../types';

interface VerificationCardItem {
  id: string;
  sourceType: string;
  integrationLabel: 'Authorized Integration' | 'Standard Connector' | 'Sandbox' | 'API Integration Ready' | 'Active';
  title: string;
  certificateRef: string;
  issuingBody: string;
  submittedRecord: string;
  officialRecord: string;
  status: DocVerificationStatus;
  timestamp: string;
  recommendation?: string;
  latencyMs: number;
}

const VERIFICATION_CARDS: VerificationCardItem[] = [
  {
    id: 'VC-01',
    sourceType: 'Authorized Issuing Authority API',
    integrationLabel: 'Standard Connector',
    title: 'Delhi Fire Service Statutory Master API',
    certificateRef: 'FSC/DL/2026/48291',
    issuingBody: 'Delhi Fire Service Headquarters',
    submittedRecord: 'Valid until 11 March 2026 (Expired Certificate)',
    officialRecord: 'Valid until 11 March 2026 (Expired in DFS Master Database)',
    status: 'EXPIRED',
    timestamp: '23 October 2026, 14:42 IST',
    recommendation: 'Manual review required. Request institution to upload renewed NOC or payment receipt.',
    latencyMs: 142,
  },
  {
    id: 'VC-02',
    sourceType: 'AICTE Historic Master Archive',
    integrationLabel: 'Active',
    title: 'AICTE National Institutional Master Repository',
    certificateRef: 'F.No. North-West/1-3829104811/2025/EOA',
    issuingBody: 'Approval Bureau, AICTE New Delhi',
    submittedRecord: 'Approved Intake: 120 Seats (Proposed enhancement)',
    officialRecord: 'Approved Intake: 60 Seats (AY 2025-26 baseline approval)',
    status: 'MISMATCH DETECTED',
    timestamp: '23 October 2026, 14:43 IST',
    recommendation: 'Manual review required. Verify whether separate enhancement approval exists.',
    latencyMs: 84,
  },
  {
    id: 'VC-03',
    sourceType: 'DigiLocker Institutional Gateway',
    integrationLabel: 'Authorized Integration',
    title: 'Ministry of Electronics & IT (MeitY) DigiLocker Repository',
    certificateRef: 'DDA/IL/2003/9102',
    issuingBody: 'Delhi Development Authority (DDA)',
    submittedRecord: '5.2 Acres Perpetual Educational Lease (Plot 14, Dwarka)',
    officialRecord: '5.2 Acres Perpetual Educational Lease (Plot 14, Dwarka) - Match',
    status: 'VERIFIED',
    timestamp: '23 October 2026, 14:44 IST',
    latencyMs: 210,
  },
  {
    id: 'VC-04',
    sourceType: 'QR Code Verification Engine',
    integrationLabel: 'Active',
    title: 'Municipal Building Safety Cryptographic QR Service',
    certificateRef: 'BSC-2026-9821',
    issuingBody: 'Public Works Department (PWD) Delhi',
    submittedRecord: 'Printed Certificate Serial: BSC-2026-9821',
    officialRecord: 'Cryptographic QR Payload Serial: BSC-2026-9281',
    status: 'MISMATCH DETECTED',
    timestamp: '23 October 2026, 14:45 IST',
    recommendation: 'Manual verification required. Possible typographical or QR encoding error.',
    latencyMs: 45,
  },
  {
    id: 'VC-05',
    sourceType: 'Digital Signature (DSC / PKI) Engine',
    integrationLabel: 'Active',
    title: 'Controller of Certifying Authorities (CCA) DSC Chain',
    certificateRef: 'UDIN-264019284BK019',
    issuingBody: 'Institute of Chartered Accountants of India (ICAI)',
    submittedRecord: 'CA Signature Valid, UDIN Active, No revocations in CRL',
    officialRecord: 'CA Signature Valid, UDIN Active, Registered with ICAI',
    status: 'VERIFIED',
    timestamp: '23 October 2026, 14:46 IST',
    latencyMs: 118,
  },
  {
    id: 'VC-06',
    sourceType: 'National Academic Depository (NAD)',
    integrationLabel: 'Authorized Integration',
    title: 'NAD / DigiLocker Academic Repository',
    certificateRef: 'NBA/ACCR-741/2024',
    issuingBody: 'National Board of Accreditation (NBA)',
    submittedRecord: 'Tier-II Accreditation valid until 30 June 2027',
    officialRecord: 'Tier-II Accreditation valid until 30 June 2027',
    status: 'VERIFIED',
    timestamp: '23 October 2026, 14:47 IST',
    latencyMs: 185,
  },
  {
    id: 'VC-07',
    sourceType: 'Municipal Corporation Portal',
    integrationLabel: 'API Integration Ready',
    title: 'Urban Local Body Occupancy Validation API',
    certificateRef: 'MCD/OC/SZ/2018/149',
    issuingBody: 'Municipal Corporation of Delhi',
    submittedRecord: '14,850 sq. m. Sanctioned Area (Ground + 4)',
    officialRecord: '14,850 sq. m. Sanctioned Area - Verified in Municipal Master',
    status: 'VERIFIED',
    timestamp: '23 October 2026, 14:48 IST',
    latencyMs: 310,
  },
  {
    id: 'VC-08',
    sourceType: 'State Fire Services Gateway',
    integrationLabel: 'Sandbox',
    title: 'Tamil Nadu Fire & Rescue Services API Connector',
    certificateRef: 'TNFRS/CBE/2026/1094',
    issuingBody: 'Tamil Nadu Fire Department',
    submittedRecord: 'Submitted Certificate pending external verification',
    officialRecord: 'Connection Timeout (HTTP 504) - Endpoint retry in queue',
    status: 'SOURCE UNAVAILABLE',
    timestamp: '23 October 2026, 14:49 IST',
    recommendation: 'Source unavailable. Automatic retry scheduled or fallback to physical verification.',
    latencyMs: 4200,
  },
];

export const VerificationHubView: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [isSyncing, setIsSyncing] = useState(false);

  const filteredCards = VERIFICATION_CARDS.filter((c) => {
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    return true;
  });

  const handleTriggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 1000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Federated Trusted Source Gateway
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Government Repository Connectors</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Trusted Source Verification Hub
          </h1>
          <p className="text-xs text-slate-500">
            Real-time authentication against DigiLocker, Issuing Authority APIs, QR cryptograms, and Digital Signature PKI
          </p>
        </div>

        <button
          onClick={handleTriggerSync}
          disabled={isSyncing}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold shadow-sm transition-colors cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
          <span>{isSyncing ? 'Polling Connectors...' : 'Poll Authorized Sources'}</span>
        </button>
      </div>

      {/* Integration Reality Notice (Statutory Integrity) */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">Authorized Connector Framework Notice: </strong>
          PRAMAAN interacts with trusted government endpoints via pre-configured API adaptors, sandbox connectors, and cryptographic verification specifications. The platform does not claim unrestricted access to production state servers without statutory MoU access tokens.
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto text-xs">
        {['all', 'VERIFIED', 'MISMATCH DETECTED', 'EXPIRED', 'SOURCE UNAVAILABLE'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
              filterStatus === st
                ? 'bg-blue-600 text-white font-semibold'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {st === 'all' ? 'All Sources (8)' : st}
          </button>
        ))}
      </div>

      {/* Verification Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4"
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {card.integrationLabel}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Latency: {card.latencyMs}ms
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {card.title}
                </h3>
                <span className="text-[11px] text-slate-500 font-mono">
                  Cert: {card.certificateRef}
                </span>
              </div>

              {/* Status Badge */}
              <div className="shrink-0">
                <span
                  className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded border uppercase ${
                    card.status === 'VERIFIED'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                      : card.status === 'EXPIRED'
                      ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800'
                      : card.status === 'MISMATCH DETECTED'
                      ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {card.status}
                </span>
              </div>
            </div>

            {/* Submitted vs Official Record Comparison */}
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700/60">
                <span className="text-[10px] uppercase font-mono text-slate-400 block">Submitted Record</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block">
                  {card.submittedRecord}
                </span>
              </div>

              <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700/60">
                <span className="text-[10px] uppercase font-mono text-blue-600 dark:text-blue-400 block">
                  Official Trusted Source Response
                </span>
                <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block font-mono">
                  {card.officialRecord}
                </span>
              </div>
            </div>

            {/* Recommendation or Verified Timestamp */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-slate-500">
              <span className="font-mono text-[10px]">
                Verified: {card.timestamp}
              </span>
              {card.recommendation && (
                <span className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                  {card.recommendation}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
