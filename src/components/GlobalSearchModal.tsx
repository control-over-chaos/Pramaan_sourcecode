import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  X,
  FileText,
  Building,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowRight,
  Shield,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GlobalSearchResult } from '../types';

export const GlobalSearchModal: React.FC = () => {
  const {
    isGlobalSearchOpen,
    setIsGlobalSearchOpen,
    applications,
    documents,
    anomalies,
    tasks,
    openApplication,
    setCurrentView,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'application' | 'document' | 'anomaly' | 'task'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus on open
  useEffect(() => {
    if (isGlobalSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
      setSelectedType('all');
    }
  }, [isGlobalSearchOpen]);

  // Global keyboard shortcut: '/' or Ctrl/Cmd + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if already inside an input/textarea
      const target = e.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if ((e.key === '/' && !isInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setIsGlobalSearchOpen(true);
      } else if (e.key === 'Escape' && isGlobalSearchOpen) {
        setIsGlobalSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGlobalSearchOpen, setIsGlobalSearchOpen]);

  // Search Results Compilation
  const results = useMemo<GlobalSearchResult[]>(() => {
    if (!query.trim()) {
      // Default recommended quick jumps
      return [
        {
          id: 'APP-2026-1042',
          title: 'APP-2026-1042 — Aryabhatta Institute of Technology',
          subtitle: 'High Attention · Expired Fire NOC · 120 vs 60 Intake Mismatch',
          type: 'application',
          targetView: 'application-detail',
          applicationId: 'APP-2026-1042',
        },
        {
          id: 'TSK-101',
          title: 'Review Expired Fire Safety NOC & Verify Renewal Challan',
          subtitle: 'Critical Task · Due Today · Ref: APP-2026-1042',
          type: 'task',
          targetView: 'document-intelligence',
          applicationId: 'APP-2026-1042',
        },
        {
          id: 'DOC-1042-01',
          title: 'Delhi_Fire_Service_NOC_2026.pdf (Fire Safety Certificate)',
          subtitle: 'Expired Status · FSC/DL/2026/48291 · Aryabhatta Institute',
          type: 'document',
          targetView: 'document-intelligence',
          applicationId: 'APP-2026-1042',
        },
        {
          id: 'ANOM-01',
          title: 'QR Payload Mismatch — Building Safety Certificate',
          subtitle: 'Cryptographic QR mismatch against state PWD record',
          type: 'anomaly',
          targetView: 'ai-findings',
          applicationId: 'APP-2026-1042',
        },
        {
          id: 'APP-2026-1087',
          title: 'APP-2026-1087 — Bhaskaracharya Institute of Technology',
          subtitle: 'Critical Review · Rectification replacement document under revalidation',
          type: 'application',
          targetView: 'application-detail',
          applicationId: 'APP-2026-1087',
        },
      ];
    }

    const q = query.toLowerCase();
    const list: GlobalSearchResult[] = [];

    // Search Applications
    applications.forEach((app) => {
      if (
        app.id.toLowerCase().includes(q) ||
        app.institutionName.toLowerCase().includes(q) ||
        app.aicteId.toLowerCase().includes(q) ||
        app.state.toLowerCase().includes(q)
      ) {
        list.push({
          id: app.id,
          title: `${app.id} — ${app.institutionName}`,
          subtitle: `AICTE ID: ${app.aicteId} · ${app.state} · ${app.verificationStatus} (${app.attentionLevel})`,
          type: 'application',
          targetView: 'application-detail',
          applicationId: app.id,
        });
      }
    });

    // Search Documents
    documents.forEach((doc) => {
      if (
        doc.fileName.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        (doc.certificateNumber && doc.certificateNumber.toLowerCase().includes(q)) ||
        doc.applicationId.toLowerCase().includes(q)
      ) {
        list.push({
          id: doc.id,
          title: `${doc.category} — ${doc.fileName}`,
          subtitle: `Status: ${doc.verificationStatus} · Cert: ${doc.certificateNumber || 'N/A'} · App: ${doc.applicationId}`,
          type: 'document',
          targetView: 'document-intelligence',
          applicationId: doc.applicationId,
        });
      }
    });

    // Search Anomalies
    anomalies.forEach((anom) => {
      if (
        anom.anomalyType.toLowerCase().includes(q) ||
        anom.institutionName.toLowerCase().includes(q) ||
        anom.applicationId.toLowerCase().includes(q) ||
        anom.reason.toLowerCase().includes(q)
      ) {
        list.push({
          id: anom.id,
          title: `Forensic: ${anom.anomalyType}`,
          subtitle: `${anom.institutionName} (${anom.applicationId}) · ${anom.reason.slice(0, 80)}...`,
          type: 'anomaly',
          targetView: 'ai-findings',
          applicationId: anom.applicationId,
        });
      }
    });

    // Search Tasks
    tasks.forEach((t) => {
      if (
        t.title.toLowerCase().includes(q) ||
        t.institutionName.toLowerCase().includes(q) ||
        t.applicationId.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      ) {
        list.push({
          id: t.id,
          title: `Task: ${t.title}`,
          subtitle: `${t.priority} Priority · ${t.institutionName} (${t.applicationId}) · Due ${t.dueDate}`,
          type: 'task',
          targetView: t.targetView,
          applicationId: t.applicationId,
        });
      }
    });

    return list;
  }, [query, applications, documents, anomalies, tasks]);

  const filteredResults = useMemo(() => {
    if (selectedType === 'all') return results;
    return results.filter((r) => r.type === selectedType);
  }, [results, selectedType]);

  const handleSelectResult = (item: GlobalSearchResult) => {
    setIsGlobalSearchOpen(false);
    if (item.applicationId) {
      openApplication(item.applicationId, item.targetView);
    } else {
      setCurrentView(item.targetView);
    }
  };

  if (!isGlobalSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-150 text-slate-900 dark:text-slate-100 flex flex-col max-h-[80vh]">
        {/* Top Search Input Bar */}
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-slate-850">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search applications, institutions, documents, tasks, certificate numbers..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs px-1.5 py-0.5 rounded"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsGlobalSearchOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Filter Badges Strip */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-1.5 overflow-x-auto text-xs">
          {[
            { id: 'all', label: 'All Results' },
            { id: 'application', label: 'Applications' },
            { id: 'task', label: 'Tasks' },
            { id: 'document', label: 'Documents' },
            { id: 'anomaly', label: 'Anomalies' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedType(cat.id as any)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${
                selectedType === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <span className="ml-auto text-[10px] font-mono text-slate-400 hidden sm:inline">
            Esc to close · / to open
          </span>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
          {filteredResults.length === 0 ? (
            <div className="py-12 text-center text-slate-400 space-y-1">
              <Search className="w-6 h-6 mx-auto mb-1 text-slate-300 dark:text-slate-600" />
              <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                No matching results found
              </p>
              <p className="text-[11px] text-slate-400">
                Try searching by Application ID (e.g. APP-2026-1042) or keyword (e.g. Fire, Intake, Workstation).
              </p>
            </div>
          ) : (
            filteredResults.map((item) => (
              <button
                key={`${item.type}-${item.id}`}
                onClick={() => handleSelectResult(item)}
                className="w-full text-left p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors flex items-start justify-between gap-3 group cursor-pointer"
              >
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 mt-0.5 group-hover:bg-blue-100 dark:group-hover:bg-blue-950 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.type === 'application' && <Building className="w-4 h-4" />}
                    {item.type === 'document' && <FileText className="w-4 h-4" />}
                    {item.type === 'task' && <CheckCircle2 className="w-4 h-4" />}
                    {item.type === 'anomaly' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 text-xs shrink-0 self-center">
                  <span className="text-[11px] hidden sm:inline">Jump</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Search scope: 12 technical applications & statutory records</span>
          <span>PRAMAAN Regulatory Intelligence</span>
        </div>
      </div>
    </div>
  );
};
