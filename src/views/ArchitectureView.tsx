import React, { useState } from 'react';
import {
  GitBranch,
  ArrowDown,
  ArrowRight,
  Database,
  ShieldCheck,
  Server,
  Layers,
  FileSearch,
  Scan,
  Users,
  CheckCircle2,
  AlertTriangle,
  Lock,
  ExternalLink,
} from 'lucide-react';

interface ArchitectureNode {
  id: string;
  number: string;
  title: string;
  layer: string;
  description: string;
  inputs: string;
  outputs: string;
  security: string;
}

const ARCH_NODES: ArchitectureNode[] = [
  {
    id: 'aicte-portal',
    number: '01',
    title: 'AICTE Existing Approval Portal',
    layer: 'Existing Ecosystem (No Replacement)',
    description: 'Institution initiates statutory proposal (EoA, New Institution, Intake Enhancement). Ingests PDF/DWG dockets and self-disclosure declarations.',
    inputs: 'Institutional login, statutory affidavits, building plans, municipal NOCs',
    outputs: 'Application dossier JSON payload dispatched via secure TLS webhooks',
    security: 'OAuth 2.0 / mTLS institutional session token',
  },
  {
    id: 'gateway',
    number: '02',
    title: 'PRAMAAN Integration Gateway',
    layer: 'Integration & Routing Layer',
    description: 'API gateway handles rate limiting, payload validation, malware scanning, and registers immutable ingestion events in the audit ledger.',
    inputs: 'Signed webhook payloads from AICTE portal',
    outputs: 'Sanitized document streams & immutable session token',
    security: 'HMAC signature verification, IP whitelisting',
  },
  {
    id: 'ingestion',
    number: '03',
    title: 'Application & Document Ingestion',
    layer: 'Document Storage & Classification',
    description: 'Separates mixed dockets, validates digital signatures, generates perceptual SHA-256 hashes, and maps documents into the 12 AICTE statutory categories.',
    inputs: 'Raw multi-page PDF/JPG streams',
    outputs: 'Classified statutory docket slots with hash stamps',
    security: 'AES-256 encryption at rest, virus quarantine isolation',
  },
  {
    id: 'doc-intel',
    number: '04',
    title: 'Document Intelligence & OCR Engine',
    layer: 'Layout & Key-Value Extraction',
    description: 'Layout-aware transformer OCR extracts certificate numbers, issuing authorities, expiration limits, intake caps, and municipal seal geometry with confidence scores.',
    inputs: 'High-resolution document image tiles',
    outputs: 'Structured JSON key-value pairs with bounding box coordinates',
    security: 'Hermetic execution sandbox, zero external data leakage',
  },
  {
    id: 'cross-verif',
    number: '05',
    title: 'Cross-Verification Engine',
    layer: 'Triangulation & Consistency',
    description: 'Triangulates extracted fields against institutional proposal claims and historical AICTE approval master records to detect silent modifications.',
    inputs: 'Extracted fields + historical AICTE master records',
    outputs: 'Side-by-side mismatch delta flags (e.g. 120 claimed vs 60 approved)',
    security: 'Deterministic comparison rules with auditable diff logs',
  },
  {
    id: 'trusted-source',
    number: '06',
    title: 'Trusted Source Gateway',
    layer: 'Authoritative Source Federation',
    description: 'Direct query layer connecting DigiLocker, Delhi Fire Service API, Municipal PWD, CCA PKI trust chains, and Council of Architecture (CoA) registries.',
    inputs: 'Statutory certificate serials and issuing dates',
    outputs: 'Authoritative authenticity confirmations or expired status flags',
    security: 'State NIC API tokens, DigiLocker pull consent',
  },
  {
    id: 'rules-engine',
    number: '07',
    title: 'Configurable Regulatory Rules Engine',
    layer: 'Approval Process Handbook Norms',
    description: 'Translates configurable AICTE policy requirements into machine-executable evaluation trees (Pass/Fail/Review) with zero hardcoded code changes.',
    inputs: 'Verified statutory attributes & institutional category',
    outputs: 'Regulatory compliance matrix (Pass/Fail/Review) with action notices',
    security: 'Immutable rule versioning signed by AICTE Administrators',
  },
  {
    id: 'infra-intel',
    number: '08',
    title: 'Infrastructure Spatial Intelligence',
    layer: 'Visual & Physical Evidence Analysis',
    description: 'Computer vision spatial analysis on laboratory photographs and CAD floor plans. Flags workstation deficits and carpet area gaps for physical inspection.',
    inputs: 'Laboratory photos, classroom angles, architectural DWG/PDF',
    outputs: 'Non-conclusive advisory observations with EVC recommendation flags',
    security: 'Geotag verification, metadata timestamp integrity check',
  },
  {
    id: 'explainability',
    number: '09',
    title: 'Explainability & Forensic Engine',
    layer: 'Transparent Evidence Synthesis',
    description: 'Assembles every anomaly, QR mismatch, and duplicate hash into an evidence-linked rationale with clear non-accusatory legal language.',
    inputs: 'Aggregated findings from modules 04 through 08',
    outputs: 'Explainable scrutiny dossier with evidence citations',
    security: 'Transparent audit logs, zero black-box automated accusations',
  },
  {
    id: 'officer-dashboard',
    number: '10',
    title: 'Officer Decision-Support Command Center',
    layer: 'Human Governance & Action Workflow',
    description: 'AICTE scrutiny and verification officers inspect findings, issue formal deficiency notices, recommend EVC inspections, or approve preliminary scrutiny.',
    inputs: 'Officer credentials, digital tokens, regulatory observations',
    outputs: 'Official deficiency notices, EVC visit terms, stage approval tokens',
    security: 'Hardware security token authentication, session timeouts',
  },
];

export const ArchitectureView: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCH_NODES[0]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Interactive System Architecture
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">Regulatory Technical Blueprint</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            End-to-End Regulatory Intelligence Architecture
          </h1>
          <p className="text-xs text-slate-500">
            How PRAMAAN integrates non-invasively into the existing AICTE ecosystem as an intelligent verification layer
          </p>
        </div>
      </div>

      {/* Main Interactive Pipeline Schematic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Cols: Pipeline Sequence */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                10-Stage Pipeline Flow (Click any stage to inspect inputs & security)
              </span>
              <span className="text-[11px] font-mono text-blue-600">
                Interactive Node Inspector
              </span>
            </div>

            <div className="space-y-2">
              {ARCH_NODES.map((node, idx) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    selectedNode.id === node.id
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 ring-1 ring-blue-500 shadow-2xs'
                      : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      {node.number}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {node.title}
                      </h4>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {node.layer}
                      </span>
                    </div>
                  </div>

                  <span className="text-xs text-blue-600 font-semibold shrink-0">
                    Inspect →
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Immutable Human Governance Principle */}
            <div className="p-3.5 bg-slate-900 text-white rounded-lg border border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    HUMAN-IN-THE-LOOP MANDATORY GOVERNANCE
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight">
                    "Final regulatory authority always remains with AICTE. AI never issues automatic approvals, rejections, or penalties."
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 font-bold shrink-0">
                Statutory Guardrail
              </span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Node Deep Inspector */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="text-[10px] font-mono uppercase text-blue-600 font-bold block">
              Stage {selectedNode.number} Architecture Detail
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
              {selectedNode.title}
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              Layer: {selectedNode.layer}
            </span>
          </div>

          <div className="space-y-1 text-xs">
            <strong className="text-slate-900 dark:text-white block">Functional Mechanism:</strong>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg border border-slate-200 dark:border-slate-700/60">
              {selectedNode.description}
            </p>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-slate-400 uppercase block">Data Inputs:</span>
              <span className="text-slate-800 dark:text-slate-200 font-medium block mt-0.5 text-[11px]">
                {selectedNode.inputs}
              </span>
            </div>

            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-blue-600 dark:text-blue-400 uppercase block">Data Outputs:</span>
              <span className="text-slate-800 dark:text-slate-200 font-medium block mt-0.5 text-[11px]">
                {selectedNode.outputs}
              </span>
            </div>

            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-emerald-600 uppercase block">Security Safeguards:</span>
              <span className="text-slate-800 dark:text-slate-200 font-medium block mt-0.5 text-[11px]">
                {selectedNode.security}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
