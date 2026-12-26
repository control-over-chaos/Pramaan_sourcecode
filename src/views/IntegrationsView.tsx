import React, { useState } from 'react';
import {
  Network,
  Server,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Shield,
  Layers,
  Key,
  Database,
  QrCode,
  Info,
} from 'lucide-react';

interface ConnectorItem {
  id: string;
  name: string;
  label: 'Integration Ready' | 'Sandbox Connected' | 'Authorized Integration Ready / Adapter' | 'Connector Framework' | 'Active' | 'Optional Authorized Connector';
  protocol: 'REST / JSON' | 'SOAP / XML' | 'mDL / PKI' | 'GraphQL' | 'Cryptographic 2D';
  status: 'Operational' | 'Degraded' | 'Sandbox Active' | 'Standby';
  description: string;
  endpointMock: string;
  latencyMs: number;
  uptimePct: string;
}

const CONNECTORS: ConnectorItem[] = [
  {
    id: 'INT-01',
    name: 'AICTE Existing Approval Portal',
    label: 'Integration Ready',
    protocol: 'REST / JSON',
    status: 'Operational',
    description: 'Bi-directional webhooks receiving application submissions, docket attachments, and returning structured verification scores to AICTE officers.',
    endpointMock: 'https://approval.aicte-india.org/api/v1/scrutiny-gateway',
    latencyMs: 64,
    uptimePct: '99.94%',
  },
  {
    id: 'INT-02',
    name: 'AICTE Institutional Master Records',
    label: 'Sandbox Connected',
    protocol: 'REST / JSON',
    status: 'Sandbox Active',
    description: 'Historical archives spanning 2020-2025 approval letters, baseline sanctioned intakes, program affiliations, and past deficiency dockets.',
    endpointMock: 'https://records.aicte-india.org/sandbox/historical-master',
    latencyMs: 82,
    uptimePct: '99.88%',
  },
  {
    id: 'INT-03',
    name: 'DigiLocker Institutional Gateway (MeitY)',
    label: 'Authorized Integration Ready / Adapter',
    protocol: 'REST / JSON',
    status: 'Operational',
    description: 'Government institutional document pull and URI resolver for perpetual land deeds, state NOCs, and gazette notifications.',
    endpointMock: 'https://api.digitallocker.gov.in/public/v2/pull/institutional-uri',
    latencyMs: 198,
    uptimePct: '99.72%',
  },
  {
    id: 'INT-04',
    name: 'State Issuing Authority APIs (Fire / PWD)',
    label: 'Connector Framework',
    protocol: 'REST / JSON',
    status: 'Operational',
    description: 'Pluggable adapter framework querying state fire safety portals, municipal building stability registries, and urban development boards.',
    endpointMock: 'https://dfs.delhigovt.nic.in/api/v2/noc/verify',
    latencyMs: 145,
    uptimePct: '98.90%',
  },
  {
    id: 'INT-05',
    name: 'High-Density QR Verification Service',
    label: 'Active',
    protocol: 'Cryptographic 2D',
    status: 'Operational',
    description: 'Client-side and server-side cryptographic 2D barcode scanner decodes digital signatures and cross-validates payload hashes with OCR text.',
    endpointMock: 'pramaan-engine://local/qr-cryptogram-evaluator',
    latencyMs: 24,
    uptimePct: '100.0%',
  },
  {
    id: 'INT-06',
    name: 'Digital Signature (DSC / PKI) Engine',
    label: 'Active',
    protocol: 'mDL / PKI',
    status: 'Operational',
    description: 'Validates X.509 certificates, CA root trust chains, Certificate Revocation Lists (CRL), and chartered accountant UDIN authentications.',
    endpointMock: 'pramaan-engine://pki/cca-trust-chain-validator',
    latencyMs: 38,
    uptimePct: '100.0%',
  },
  {
    id: 'INT-07',
    name: 'National Academic Depository (NAD)',
    label: 'Optional Authorized Connector',
    protocol: 'REST / JSON',
    status: 'Standby',
    description: 'Authorized connector for university degree certificates, faculty qualifications, and NBA accreditation repositories.',
    endpointMock: 'https://nad.digitallocker.gov.in/api/v1/accreditation-query',
    latencyMs: 215,
    uptimePct: '99.50%',
  },
];

export const IntegrationsView: React.FC = () => {
  const [connectors, setConnectors] = useState<ConnectorItem[]>(CONNECTORS);
  const [testingId, setTestingId] = useState<string | null>(null);

  const handleTestConnection = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      setTestingId(null);
    }, 1200);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Interoperability Gateway
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Government Inter-Portal Infrastructure</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            API & Integration Center
          </h1>
          <p className="text-xs text-slate-500">
            Plug-and-play adapter connectors interfacing with AICTE existing portal, DigiLocker, state authorities, and PKI trust anchors
          </p>
        </div>
      </div>

      {/* Realistic Integration Statement */}
      <div className="bg-slate-100 dark:bg-slate-800/80 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-3">
        <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="text-slate-900 dark:text-white">API Boundary & Gateway Federation: </strong>
          PRAMAAN interfaces transparently with external endpoints through standardized operational connector frameworks ("Authorized Integration Ready", "Sandbox Connected", "Connector Framework"). Deployed instances connect these standard adapters directly to designated NIC or state issuing gateways.
        </div>
      </div>

      {/* Connectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {connectors.map((conn) => (
          <div
            key={conn.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <div>
                <span className="text-[10px] font-mono uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {conn.label}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {conn.name}
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">
                  Protocol: {conn.protocol}
                </span>
              </div>

              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase shrink-0 ${
                  conn.status === 'Operational' || conn.status === 'Sandbox Active'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-amber-50 text-amber-700 border-amber-300'
                }`}
              >
                {conn.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {conn.description}
            </p>

            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700/60 text-xs font-mono space-y-1">
              <span className="text-[10px] text-slate-400 block uppercase">Endpoint Contract:</span>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 break-all block">
                {conn.endpointMock}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>Latency: {conn.latencyMs}ms</span>
                <span>Uptime: {conn.uptimePct}</span>
              </div>

              <button
                onClick={() => handleTestConnection(conn.id)}
                disabled={testingId === conn.id}
                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer"
              >
                {testingId === conn.id ? 'Pinging...' : 'Ping Endpoint'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
