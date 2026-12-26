import React from 'react';
import {
  LayoutDashboard,
  FileSpreadsheet,
  Building2,
  FileSearch,
  CheckCircle,
  SlidersHorizontal,
  Box,
  AlertOctagon,
  Clock,
  History,
  Network,
  BarChart3,
  Shield,
  GitBranch,
  TrendingUp,
  X,
  ChevronRight,
  FolderOpen,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_ROLES } from '../data/mockData';

export const Sidebar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    currentRole,
    currentUser,
    applications,
    anomalies,
    complianceRules,
    auditEvents,
    hasPermission,
    selectedApplication,
    hasSelectedApplication,
    clearSelectedApplication,
  } = useApp();

  const activeAnomaliesCount = anomalies.filter((a) => a.status === 'Active').length;
  const criticalAppsCount = applications.filter((a) => a.attentionLevel === 'CRITICAL REVIEW').length;
  const currentRoleInfo = USER_ROLES.find((r) => r.role === currentRole) || USER_ROLES[0];

  const NAV_ITEMS = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
      description: 'Officer workload, assigned cases & priority triage',
    },
    {
      id: 'applications',
      label: 'My Applications',
      icon: FileSpreadsheet,
      badge: applications.length.toString(),
      description: 'Directory of institutional scrutiny dossiers',
    },
    {
      id: 'document-intelligence',
      label: 'Document Intelligence',
      icon: FileSearch,
      badge: 'OCR',
      description: 'Multi-modal extraction & statutory field validation',
    },
    {
      id: 'verification-hub',
      label: 'Source Verification',
      icon: CheckCircle,
      badge: 'DigiLocker',
      description: 'Issuing authority APIs, QR & digital signatures',
    },
    {
      id: 'compliance-engine',
      label: 'Compliance Review',
      icon: SlidersHorizontal,
      badge: complianceRules.length.toString(),
      description: 'Approval Process Handbook (APH) rule engine',
    },
    {
      id: 'infrastructure',
      label: 'Infrastructure Review',
      icon: Box,
      badge: null,
      description: 'Computer lab & floor plan visual assessments',
    },
    {
      id: 'ai-findings',
      label: 'AI-Assisted Findings',
      icon: AlertOctagon,
      badge: activeAnomaliesCount > 0 ? `${activeAnomaliesCount} flag` : null,
      description: 'Advisory indicators & discrepancy explanations',
    },
    {
      id: 'attention-queue',
      label: 'Review Queue',
      icon: Clock,
      badge: criticalAppsCount > 0 ? `${criticalAppsCount} critical` : null,
      description: 'Risk-based priority triage & attention queue',
    },
    {
      id: 'institution-profile',
      label: 'Institution 360°',
      icon: Building2,
      badge: null,
      description: 'Multi-year approvals, campus details & history',
    },
    {
      id: 'audit-trail',
      label: 'Audit Trail',
      icon: History,
      badge: auditEvents.length.toString(),
      description: 'Chronological immutable statutory event ledger',
    },
    {
      id: 'analytics',
      label: 'Analytics & Reports',
      icon: BarChart3,
      badge: null,
      description: 'Processing velocity, deficiency distributions',
    },
    {
      id: 'security',
      label: 'Security & Governance',
      icon: Shield,
      badge: null,
      description: 'RBAC matrix, TLS session & access policies',
    },
    {
      id: 'integrations',
      label: 'API & Integrations',
      icon: Network,
      badge: null,
      description: 'DigiLocker, State Portals & AICTE sandbox',
    },
    {
      id: 'architecture',
      label: 'System Architecture',
      icon: GitBranch,
      badge: null,
      description: 'End-to-end integration and regulatory verification flow',
    },
    {
      id: 'impact',
      label: 'Before vs After Impact',
      icon: TrendingUp,
      badge: 'Metrics',
      description: 'Scrutiny transformation & performance benchmarks',
    },
  ];

  // Filter based on authenticated user's role permissions
  const visibleNavItems = NAV_ITEMS.filter((item) => hasPermission(item.id));

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 select-none">
      {/* Active Case Badge if an application is currently selected */}
      {hasSelectedApplication && (
        <div className="p-3 border-b border-slate-800 bg-blue-950/40">
          <div className="flex items-center justify-between text-[11px] font-mono text-blue-300 mb-1">
            <span className="flex items-center gap-1 font-semibold uppercase">
              <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
              <span>Active Case File</span>
            </span>
            <button
              onClick={clearSelectedApplication}
              className="text-slate-400 hover:text-white p-0.5 rounded hover:bg-slate-800 transition-colors cursor-pointer"
              title="Close Case File and return to Workspace"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-white font-mono">{selectedApplication.id}</p>
            <p className="text-[11px] text-slate-300 truncate">{selectedApplication.institutionName}</p>
            <p className="text-[10px] text-slate-400 font-mono">Stage: {selectedApplication.verificationStatus}</p>
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold flex items-center justify-between">
          <span>Operational Modules</span>
          <span className="text-[10px] text-slate-600 font-mono">{visibleNavItems.length} active</span>
        </div>

        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors text-left group cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded shrink-0 uppercase ${
                    isActive
                      ? 'bg-blue-800 text-white font-bold'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Authenticated Workspace Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/60 text-xs space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase text-slate-400">Jurisdiction</span>
          <span className="text-[10px] text-emerald-400 font-mono">Active</span>
        </div>
        <p className="text-[11px] font-medium text-slate-300 truncate">
          {currentUser?.department ? currentUser.department.split('&')[0] : 'Bureau of Approval'}
        </p>
        <p className="text-[10px] text-slate-500 font-mono">
          {currentUser?.organization || 'AICTE Regulatory System'}
        </p>
      </div>
    </aside>
  );
};
