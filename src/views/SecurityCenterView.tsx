import React from 'react';
import {
  Shield,
  Lock,
  Key,
  Database,
  CheckCircle2,
  Users,
  Clock,
  Eye,
  FileText,
  Server,
  Layers,
} from 'lucide-react';
import { USER_ROLES } from '../data/mockData';

interface RolePermission {
  feature: string;
  institution: boolean;
  scrutiny: boolean;
  verification: boolean;
  inspection: boolean;
  approving: boolean;
  admin: boolean;
}

const PERMISSIONS_MATRIX: RolePermission[] = [
  { feature: 'Submit Application & Rectification Documents', institution: true, scrutiny: false, verification: false, inspection: false, approving: false, admin: true },
  { feature: 'View Preliminary AI Scrutiny Findings', institution: false, scrutiny: true, verification: true, inspection: true, approving: true, admin: true },
  { feature: 'Issue Statutory Deficiency Notices', institution: false, scrutiny: true, verification: false, inspection: false, approving: true, admin: true },
  { feature: 'Execute Forensic Perceptual Hash Audits', institution: false, scrutiny: false, verification: true, inspection: false, approving: false, admin: true },
  { feature: 'Submit EVC On-Site Inspection Recommendations', institution: false, scrutiny: true, verification: false, inspection: true, approving: true, admin: true },
  { feature: 'Grant Final Statutory EoA / Approval Clearance', institution: false, scrutiny: false, verification: false, inspection: false, approving: true, admin: false },
  { feature: 'Configure Machine-Readable Regulatory Rules', institution: false, scrutiny: false, verification: false, inspection: false, approving: false, admin: true },
  { feature: 'Export Immutable Cryptographic Audit Reports', institution: false, scrutiny: true, verification: true, inspection: false, approving: true, admin: true },
];

export const SecurityCenterView: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
              Government Cloud Security Posture
            </span>
            <span className="text-slate-400 font-mono text-xs">·</span>
            <span className="text-xs text-slate-500">MeitY Certified Architecture</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-display mt-0.5">
            Security & Governance Center
          </h1>
          <p className="text-xs text-slate-500">
            Role-based access control, cryptographic verification, immutable logging, and sensitive institutional data safeguards
          </p>
        </div>
      </div>

      {/* Security Pillars Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-blue-600">
            <Lock className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Data Encryption
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            All institutional dossiers encrypted with AES-256 at rest and transmitted strictly over TLS 1.3 with Perfect Forward Secrecy.
          </p>
          <span className="text-[10px] font-mono text-emerald-600 font-bold block">
            FIPS 140-2 Compliant
          </span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-indigo-600">
            <Users className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Role-Based Access
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            6 distinct statutory roles prevent privilege escalation. Institutions can only view deficiencies; officers cannot auto-finalize without approvals.
          </p>
          <span className="text-[10px] font-mono text-emerald-600 font-bold block">
            Principle of Least Privilege
          </span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-amber-600">
            <Clock className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Audit Immutability
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Every document viewed, field extracted, or status altered produces a cryptographic log entry signed by AICTE session tokens.
          </p>
          <span className="text-[10px] font-mono text-emerald-600 font-bold block">
            Non-Repudiation Guaranteed
          </span>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-emerald-600">
            <Key className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Session Governance
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Short-lived JWT bearer tokens, hardware security key support (FIDO2), and automatic timeout after 15 minutes of inactivity.
          </p>
          <span className="text-[10px] font-mono text-emerald-600 font-bold block">
            Active Session Security
          </span>
        </div>
      </div>

      {/* RBAC Access Matrix Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
            Role-Based Access Control (RBAC) Entitlements Matrix
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            6 Official Personas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Statutory Action / Feature</th>
                <th className="py-3 px-3 text-center">Institution</th>
                <th className="py-3 px-3 text-center">Scrutiny</th>
                <th className="py-3 px-3 text-center">Verification</th>
                <th className="py-3 px-3 text-center">Inspection</th>
                <th className="py-3 px-3 text-center">Approver</th>
                <th className="py-3 px-3 text-center">Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {PERMISSIONS_MATRIX.map((perm, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                    {perm.feature}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.institution ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.scrutiny ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.verification ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.inspection ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.approving ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {perm.admin ? <CheckCircle2 className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-slate-300 dark:text-slate-700">·</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
