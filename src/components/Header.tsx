import React, { useState } from 'react';
import {
  Bell,
  Sparkles,
  FileText,
  User,
  ChevronDown,
  X,
  CheckCircle2,
  AlertTriangle,
  Info,
  Clock,
  Layers,
  LogOut,
  Shield,
  KeyRound,
  Lock,
  ArrowRight,
  ExternalLink,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_ROLES, AUTH_USERS } from '../data/mockData';
import { UserRole } from '../types';

export const Header: React.FC = () => {
  const {
    currentRole,
    currentUser,
    logout,
    switchUserRole,
    notifications,
    markNotificationRead,
    setIsCopilotOpen,
    setIsReportOpen,
    setIsGlobalSearchOpen,
    selectedApplication,
    hasSelectedApplication,
    clearSelectedApplication,
    currentView,
    setCurrentView,
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showEvaluationTools, setShowEvaluationTools] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const officerName = currentUser ? currentUser.name : 'Dr. Rajeshwar Pant';
  const officerDesignation = currentUser ? currentUser.designation : 'Senior Scrutiny Officer';
  const officerInitials = currentUser ? currentUser.avatarInitials : 'RP';

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 select-none">
      {/* Top Government Masthead Strip */}
      <div className="bg-slate-950 px-4 sm:px-6 py-1.5 border-b border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-slate-300">Government of India</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Ministry of Education</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>All India Council for Technical Education (AICTE)</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-blue-300/90 font-mono text-[11px]">PRAMAAN Regulatory Platform</span>
        </div>
        <div className="hidden md:flex items-center gap-3 text-[11px] text-slate-400">
          <span className="text-emerald-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Secure Session · TLS 1.3
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Audit Logging Enabled</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          {hasSelectedApplication ? (
            <span className="text-slate-200 flex items-center gap-1.5">
              <span>Current Case: <strong className="font-mono text-blue-300">{selectedApplication.id}</strong></span>
              <button
                onClick={clearSelectedApplication}
                className="text-[10px] text-slate-400 hover:text-white px-1.5 py-0.2 rounded bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                title="Close active case dossier"
              >
                Close
              </button>
            </span>
          ) : (
            <span className="text-slate-300 font-mono">
              Workspace: {currentUser ? currentUser.department.split('&')[0] : 'Approval Bureau'}
            </span>
          )}
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 sm:gap-6">
        {/* Brand & Wordmark with Official PRAMAAN Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => {
              clearSelectedApplication();
              setCurrentView('overview');
            }}
            className="flex items-center gap-3 text-left cursor-pointer group"
          >
            <div className="h-10 px-2 py-0.5 bg-white rounded-md border border-slate-200/90 flex items-center justify-center shrink-0 shadow-xs">
              <img
                src="/assets/aistudio/WhatsApp_Image_2026-10-24_at_18.54.42_09f32836.jpeg"
                alt="PRAMAAN — प्रमाण से विश्वास। Trust, Backed by Proof."
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold tracking-tight text-white font-display">PRAMAAN</span>
                <span className="text-slate-400 font-mono text-[11px]">·</span>
                <span className="text-xs text-amber-300/95 font-medium">प्रमाण से विश्वास।</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-none mt-0.5">
                Institutional Verification & Regulatory Compliance Intelligence Platform
              </p>
            </div>
          </button>
        </div>

        {/* Center Breadcrumb & Context Marker */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
          <Layers className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <button
            onClick={() => {
              clearSelectedApplication();
              setCurrentView('overview');
            }}
            className="hover:text-slate-200 transition-colors cursor-pointer"
          >
            Dashboard
          </button>
          <span aria-hidden="true" className="text-slate-600">/</span>
          {hasSelectedApplication ? (
            <>
              <button
                onClick={() => setCurrentView('applications')}
                className="hover:text-slate-200 transition-colors cursor-pointer"
              >
                My Applications
              </button>
              <span aria-hidden="true" className="text-slate-600">/</span>
              <span className="text-blue-300 font-mono font-medium">
                {selectedApplication.id} ({selectedApplication.institutionName})
              </span>
            </>
          ) : (
            <span className="text-slate-200 font-medium capitalize">
              {currentView === 'overview' ? 'Officer Workspace' : currentView.replace('-', ' ')}
            </span>
          )}
        </div>

        {/* Global Search Quick Trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsGlobalSearchOpen(true)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer w-44 lg:w-56 justify-between shadow-2xs"
            title="Search applications, documents, tasks across PRAMAAN (/)"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate text-[11px]">Search PRAMAAN...</span>
            </span>
            <kbd className="px-1.5 py-0.2 text-[10px] font-mono bg-slate-900 border border-slate-700 text-slate-400 rounded">
              /
            </kbd>
          </button>

          <button
            onClick={() => setIsGlobalSearchOpen(true)}
            className="md:hidden p-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Search (/)"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>

        {/* Right Primary Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* SAHAYAK AI Assistant Trigger */}
          <button
            onClick={() => setIsCopilotOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-950/80 hover:bg-blue-900 border border-blue-700/50 text-blue-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
            title="Open Sahayak AI Regulatory Assistance"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Sahayak</span>
          </button>

          {/* Dossier Report Preview (Contextual - Only shown when case is active) */}
          {hasSelectedApplication && (
            <button
              onClick={() => setIsReportOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              title="Preview Printable Official AICTE Validation Report"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Validation Report</span>
            </button>
          )}

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
              title="Official Alert Center"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-600 text-[10px] font-bold text-white rounded-full flex items-center justify-center font-mono">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white dark:bg-slate-900 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs tracking-tight">AICTE Regulatory Alert Center</span>
                    <span className="text-[11px] font-mono text-slate-500">({unreadCount} new)</span>
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer transition-colors ${
                        !notif.read ? 'bg-blue-50/50 dark:bg-blue-950/20' : ''
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {notif.priority === 'High' ? (
                          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        ) : notif.priority === 'Inspection' ? (
                          <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-semibold leading-tight">{notif.title}</p>
                            <span className="text-[10px] text-slate-400 font-mono shrink-0">{notif.timestamp}</span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                            {notif.message}
                          </p>
                          {notif.applicationId && (
                            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-mono">
                              Ref: {notif.applicationId}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 text-center">
                  <span className="text-[11px] text-slate-500 font-mono">Regulatory Message Bus Connected</span>
                </div>
              </div>
            )}
          </div>

          {/* Authenticated User Account Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-left transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-md bg-blue-600 text-white font-bold font-mono text-xs flex items-center justify-center shrink-0 shadow-xs">
                {officerInitials}
              </div>
              <div className="leading-tight hidden sm:block">
                <span className="block text-xs font-semibold text-slate-100 max-w-[130px] truncate">
                  {officerName}
                </span>
                <span className="block text-[10px] text-slate-400 max-w-[130px] truncate">
                  {officerDesignation}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            </button>

            {/* Authenticated User Popover */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-76 sm:w-84 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 py-3 z-50 text-slate-900 dark:text-slate-100 animate-in fade-in slide-in-from-top-1 duration-150">
                {/* User Profile Header */}
                <div className="px-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600 text-white font-bold font-mono text-sm flex items-center justify-center shrink-0 shadow-xs">
                      {officerInitials}
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs text-slate-900 dark:text-white font-display">
                        {officerName}
                      </p>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">
                        {officerDesignation}
                      </p>
                      <p className="text-[10px] text-slate-500 font-mono">
                        {currentUser?.email || 'officer.pant@aicte-india.org'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[10px] font-mono text-slate-500 space-y-0.5">
                    <div>Emp ID: <strong className="text-slate-700 dark:text-slate-300">{currentUser?.employeeId || 'AICTE-7821'}</strong></div>
                    <div>Region: <strong className="text-slate-700 dark:text-slate-300">{currentUser?.assignedRegion || 'Northern Desk'}</strong></div>
                  </div>
                </div>

                {/* Profile Links */}
                <div className="py-1.5 px-2 text-xs">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      setCurrentView('security');
                    }}
                    className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5 text-blue-500" />
                    <span>Account Security & RBAC Clearance</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      setIsCopilotOpen(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Sahayak Regulatory Assistant</span>
                  </button>
                </div>

                {/* Separated Non-Production Evaluation Tool */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 px-3">
                  <button
                    onClick={() => setShowEvaluationTools(!showEvaluationTools)}
                    className="w-full text-left py-1 text-[11px] font-mono text-slate-400 hover:text-slate-200 flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      <KeyRound className="w-3 h-3 text-slate-400" />
                      <span>Role Switcher (Evaluation Tool)</span>
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {showEvaluationTools ? 'Hide' : 'Expand'}
                    </span>
                  </button>

                  {showEvaluationTools && (
                    <div className="mt-2 space-y-1 pb-1">
                      {USER_ROLES.map((r) => (
                        <button
                          key={r.role}
                          onClick={() => {
                            switchUserRole(r.role as UserRole);
                            setShowUserMenu(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                            currentRole === r.role
                              ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold'
                              : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          <span>{r.title}</span>
                          {currentRole === r.role && (
                            <CheckCircle2 className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sign Out Action */}
                <div className="pt-2 mt-1 border-t border-slate-100 dark:border-slate-800 px-2">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      logout();
                    }}
                    className="w-full text-left px-3 py-2 rounded-md hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-medium text-xs flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out of PRAMAAN</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
