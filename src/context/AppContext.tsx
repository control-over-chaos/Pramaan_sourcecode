import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  UserRole,
  Application,
  Institution,
  DocumentItem,
  CrossVerificationItem,
  ComplianceRule,
  AnomalyFinding,
  InfrastructureEvidence,
  AuditEvent,
  NotificationItem,
  RectificationNotice,
  VerificationStatus,
  AuthUser,
  OfficerTask,
  OfficerNote,
  SavedCaseProgress,
  ApplicationListFilters,
  TaskStatus,
} from '../types';
import {
  INITIAL_APPLICATIONS,
  INITIAL_INSTITUTIONS,
  INITIAL_DOCUMENTS,
  INITIAL_CROSS_VERIFICATION,
  INITIAL_COMPLIANCE_RULES,
  INITIAL_ANOMALIES,
  INITIAL_INFRASTRUCTURE,
  INITIAL_AUDIT_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RECTIFICATIONS,
  INITIAL_TASKS,
  INITIAL_OFFICER_NOTES,
  AUTH_USERS,
} from '../data/mockData';

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  scrutiny_officer: [
    'overview',
    'applications',
    'application-detail',
    'document-intelligence',
    'verification-hub',
    'compliance-engine',
    'infrastructure',
    'ai-findings',
    'attention-queue',
    'audit-trail',
    'analytics',
  ],
  verification_officer: [
    'overview',
    'applications',
    'application-detail',
    'verification-hub',
    'document-intelligence',
    'ai-findings',
    'audit-trail',
    'analytics',
  ],
  inspection_officer: [
    'overview',
    'applications',
    'application-detail',
    'institution-profile',
    'infrastructure',
    'ai-findings',
    'audit-trail',
    'analytics',
  ],
  approving_authority: [
    'overview',
    'applications',
    'application-detail',
    'attention-queue',
    'compliance-engine',
    'infrastructure',
    'ai-findings',
    'analytics',
    'audit-trail',
  ],
  admin: [
    'overview',
    'applications',
    'application-detail',
    'institution-profile',
    'document-intelligence',
    'verification-hub',
    'compliance-engine',
    'infrastructure',
    'ai-findings',
    'attention-queue',
    'audit-trail',
    'integrations',
    'analytics',
    'security',
    'architecture',
    'impact',
  ],
  institution: [
    'overview',
    'applications',
    'application-detail',
    'document-intelligence',
    'compliance-engine',
    'audit-trail',
  ],
};

interface AppContextType {
  // Authentication & Session
  isAuthenticated: boolean;
  currentUser: AuthUser | null;
  login: (user: AuthUser, remember?: boolean) => void;
  logout: () => void;
  switchUserRole: (role: UserRole) => void;

  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  hasPermission: (viewId: string) => boolean;

  // Application Selection (Level 1 Workspace vs Level 2 Case)
  selectedApplicationId: string | null;
  setSelectedApplicationId: (id: string | null) => void;
  hasSelectedApplication: boolean;
  openApplication: (id: string, targetView?: string) => void;
  clearSelectedApplication: () => void;

  // Tasks System (Distinct from Applications)
  tasks: OfficerTask[];
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;

  // Officer Notes System
  officerNotes: OfficerNote[];
  addOfficerNote: (note: Omit<OfficerNote, 'id' | 'timestamp'>) => void;

  // Case Progress & "Continue Last Case"
  lastVisitedCase: SavedCaseProgress | null;
  saveAndContinueLater: () => void;
  saveToast: string | null;
  dismissSaveToast: () => void;

  // Persistent List Filters
  applicationListFilters: ApplicationListFilters;
  setApplicationListFilters: React.Dispatch<React.SetStateAction<ApplicationListFilters>>;
  resetApplicationListFilters: () => void;

  // Global Search
  isGlobalSearchOpen: boolean;
  setIsGlobalSearchOpen: (open: boolean) => void;

  // Sahayak Display Mode (Right Drawer vs Center Modal)
  isSahayakDrawer: boolean;
  setIsSahayakDrawer: (isDrawer: boolean) => void;

  selectedInstitutionId: string;
  setSelectedInstitutionId: (id: string) => void;
  applications: Application[];
  institutions: Institution[];
  documents: DocumentItem[];
  crossVerifications: CrossVerificationItem[];
  complianceRules: ComplianceRule[];
  anomalies: AnomalyFinding[];
  infrastructure: InfrastructureEvidence[];
  auditEvents: AuditEvent[];
  notifications: NotificationItem[];
  rectifications: RectificationNotice[];
  isDemoActive: boolean;
  setIsDemoActive: (active: boolean) => void;
  isCopilotOpen: boolean;
  setIsCopilotOpen: (open: boolean) => void;
  isReportOpen: boolean;
  setIsReportOpen: (open: boolean) => void;
  isUploadOpen: boolean;
  setIsUploadOpen: (open: boolean) => void;
  isRectificationOpen: boolean;
  setIsRectificationOpen: (open: boolean) => void;
  // Methods
  addCustomRule: (rule: Omit<ComplianceRule, 'id'>) => void;
  updateApplicationStatus: (appId: string, status: VerificationStatus, note?: string) => void;
  submitRectification: (rectId: string, responseDoc: string, explanation: string) => void;
  addAuditEvent: (action: string, result: string, ref: string, appId?: string) => void;
  markNotificationRead: (id: string) => void;
  resolveAnomaly: (anomalyId: string) => void;
  runSimulatedUpload: (fileData: Partial<DocumentItem>) => void;
  selectedApplication: Application;
  selectedInstitution: Institution;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const saved = sessionStorage.getItem('pramaan_session') || localStorage.getItem('pramaan_session');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage error
    }
    return null;
  });

  const isAuthenticated = Boolean(currentUser);

  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return currentUser ? currentUser.role : 'scrutiny_officer';
  });

  const [currentView, setCurrentView] = useState<string>('overview');
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null);
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>('INST-001');

  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [institutions] = useState<Institution[]>(INITIAL_INSTITUTIONS);
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [crossVerifications] = useState<CrossVerificationItem[]>(INITIAL_CROSS_VERIFICATION);
  const [complianceRules, setComplianceRules] = useState<ComplianceRule[]>(INITIAL_COMPLIANCE_RULES);
  const [anomalies, setAnomalies] = useState<AnomalyFinding[]>(INITIAL_ANOMALIES);
  const [infrastructure] = useState<InfrastructureEvidence[]>(INITIAL_INFRASTRUCTURE);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>(INITIAL_AUDIT_EVENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [rectifications, setRectifications] = useState<RectificationNotice[]>(INITIAL_RECTIFICATIONS);

  const [isDemoActive, setIsDemoActive] = useState<boolean>(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isSahayakDrawer, setIsSahayakDrawer] = useState<boolean>(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);
  const [isUploadOpen, setIsUploadOpen] = useState<boolean>(false);
  const [isRectificationOpen, setIsRectificationOpen] = useState<boolean>(false);

  // UX Systems: Tasks & Officer Notes
  const [tasks, setTasks] = useState<OfficerTask[]>(INITIAL_TASKS);
  const [officerNotes, setOfficerNotes] = useState<OfficerNote[]>(INITIAL_OFFICER_NOTES);

  // UX Systems: Last Visited Case & Progress Preservation
  const [lastVisitedCase, setLastVisitedCase] = useState<SavedCaseProgress | null>(() => {
    return {
      applicationId: 'APP-2026-1042',
      institutionName: 'Aryabhatta Institute of Technology',
      currentStage: 'Under Scrutiny',
      savedAt: '26 Oct 2026, 09:15 IST',
      lastActiveView: 'application-detail',
    };
  });
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // UX Systems: Persistent List Filters for Applications View
  const [applicationListFilters, setApplicationListFilters] = useState<ApplicationListFilters>({
    searchQuery: '',
    category: 'all',
    state: 'all',
    status: 'all',
    priority: 'all',
    inspectionOnly: false,
    sortField: 'id',
    sortAsc: false,
  });

  const resetApplicationListFilters = () => {
    setApplicationListFilters({
      searchQuery: '',
      category: 'all',
      state: 'all',
      status: 'all',
      priority: 'all',
      inspectionOnly: false,
      sortField: 'id',
      sortAsc: false,
    });
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status } : t))
    );
    addAuditEvent(
      'Officer Task Updated',
      `Task ${taskId} status transitioned to ${status}`,
      taskId
    );
  };

  const addOfficerNote = (noteData: Omit<OfficerNote, 'id' | 'timestamp'>) => {
    const newNote: OfficerNote = {
      id: `NOTE-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      ...noteData,
    };
    setOfficerNotes((prev) => [newNote, ...prev]);
    addAuditEvent(
      'Officer Note Appended',
      `Official observation added under dossier ${noteData.applicationId}: "${noteData.noteText.slice(0, 60)}..."`,
      newNote.id,
      noteData.applicationId
    );
  };

  const saveAndContinueLater = () => {
    const appToSave = selectedApplication;
    if (appToSave) {
      const progress: SavedCaseProgress = {
        applicationId: appToSave.id,
        institutionName: appToSave.institutionName,
        currentStage: appToSave.verificationStatus,
        savedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        lastActiveView: currentView,
      };
      setLastVisitedCase(progress);
      setSaveToast(`Progress saved for ${appToSave.id} (${appToSave.institutionName}). Work docket updated.`);
      setTimeout(() => setSaveToast(null), 4000);
      addAuditEvent(
        'Case Progress Saved',
        `Officer saved progress and state for dossier ${appToSave.id} to resume later`,
        `SAVE-${appToSave.id}`,
        appToSave.id
      );
    }
  };

  const dismissSaveToast = () => setSaveToast(null);

  const hasSelectedApplication = Boolean(selectedApplicationId);

  const selectedApplication = useMemo(() => {
    if (selectedApplicationId) {
      const match = applications.find((app) => app.id === selectedApplicationId);
      if (match) return match;
    }
    return applications[0];
  }, [applications, selectedApplicationId]);

  const selectedInstitution = useMemo(() => {
    if (selectedApplicationId) {
      const match = institutions.find(
        (inst) => inst.id === selectedInstitutionId || inst.name === selectedApplication.institutionName
      );
      if (match) return match;
    }
    return institutions[0];
  }, [institutions, selectedInstitutionId, selectedApplication, selectedApplicationId]);

  const addAuditEvent = (action: string, result: string, ref: string, appId?: string) => {
    const effectiveAppId = appId || (selectedApplicationId || undefined);
    const newEvent: AuditEvent = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      applicationId: effectiveAppId,
      institutionName: effectiveAppId ? selectedApplication.institutionName : undefined,
      userOrSystem: currentUser ? currentUser.name : (currentRole === 'institution' ? 'Institution User (Registrar)' : 'AICTE Officer'),
      role: currentRole,
      action,
      result,
      reference: ref,
    };
    setAuditEvents((prev) => [newEvent, ...prev]);
  };

  const login = (user: AuthUser, remember = false) => {
    setCurrentUser(user);
    setCurrentRole(user.role);
    setSelectedApplicationId(null);
    setCurrentView('overview');
    try {
      const serialized = JSON.stringify(user);
      sessionStorage.setItem('pramaan_session', serialized);
      if (remember) {
        localStorage.setItem('pramaan_session', serialized);
      }
    } catch {
      // storage quota/unsupported
    }
    const newEvent: AuditEvent = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      userOrSystem: user.name,
      role: user.role,
      action: 'Authorized User Login',
      result: `Authenticated regulatory session established under ${user.department}. Security verification cleared.`,
      reference: `SESSION-${user.employeeId}`,
    };
    setAuditEvents((prev) => [newEvent, ...prev]);
  };

  const logout = () => {
    if (currentUser) {
      const newEvent: AuditEvent = {
        id: `AUD-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        userOrSystem: currentUser.name,
        role: currentUser.role,
        action: 'User Session Terminated',
        result: `Officer session terminated securely. Session token cleared and invalidated.`,
        reference: `LOGOUT-${currentUser.employeeId}`,
      };
      setAuditEvents((prev) => [newEvent, ...prev]);
    }
    try {
      sessionStorage.removeItem('pramaan_session');
      localStorage.removeItem('pramaan_session');
    } catch {
      // storage error
    }
    setCurrentUser(null);
    setSelectedApplicationId(null);
    setCurrentView('overview');
  };

  const switchUserRole = (role: UserRole) => {
    const matchingUser = AUTH_USERS.find((u) => u.role === role) || AUTH_USERS[0];
    setCurrentUser(matchingUser);
    setCurrentRole(role);
    try {
      sessionStorage.setItem('pramaan_session', JSON.stringify(matchingUser));
    } catch {
      // storage error
    }
    const newEvent: AuditEvent = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      userOrSystem: matchingUser.name,
      role: role,
      action: 'Demonstration Persona Switch',
      result: `Evaluation context switched to: ${matchingUser.designation} (${matchingUser.department})`,
      reference: `EVAL-${matchingUser.employeeId}`,
    };
    setAuditEvents((prev) => [newEvent, ...prev]);
  };

  const openApplication = (id: string, targetView = 'application-detail') => {
    setSelectedApplicationId(id);
    const targetApp = applications.find((a) => a.id === id);
    if (targetApp) {
      const targetInst = institutions.find((inst) => inst.name === targetApp.institutionName);
      if (targetInst) {
        setSelectedInstitutionId(targetInst.id);
      }
      setLastVisitedCase({
        applicationId: targetApp.id,
        institutionName: targetApp.institutionName,
        currentStage: targetApp.verificationStatus,
        savedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
        lastActiveView: targetView,
      });
    }
    setCurrentView(targetView);
    const newEvent: AuditEvent = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST',
      applicationId: id,
      institutionName: targetApp ? targetApp.institutionName : undefined,
      userOrSystem: currentUser ? currentUser.name : 'AICTE Officer',
      role: currentRole,
      action: 'Case Dossier Opened',
      result: `Officer opened application dossier ${id} for regulatory scrutiny`,
      reference: `CASE-${id}`,
    };
    setAuditEvents((prev) => [newEvent, ...prev]);
  };

  const clearSelectedApplication = () => {
    setSelectedApplicationId(null);
    setCurrentView('overview');
  };

  const hasPermission = (viewId: string) => {
    const allowed = ROLE_PERMISSIONS[currentRole] || ROLE_PERMISSIONS.scrutiny_officer;
    return allowed.includes(viewId);
  };

  const addCustomRule = (ruleData: Omit<ComplianceRule, 'id'>) => {
    const newRule: ComplianceRule = {
      id: `RULE-CUST-${Date.now().toString().slice(-4)}`,
      ...ruleData,
      isCustom: true,
      status: 'REVIEW',
      action: 'Active custom rule evaluating live dossiers',
    };
    setComplianceRules((prev) => [newRule, ...prev]);
    addAuditEvent('Configurable Rule Added', `Rule "${ruleData.ruleName}" registered in live engine`, newRule.id);
  };

  const updateApplicationStatus = (appId: string, status: VerificationStatus, note?: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          return {
            ...app,
            verificationStatus: status,
            humanReviewRequired: status !== 'Compliance Cleared' && status !== 'Verified',
          };
        }
        return app;
      })
    );
    addAuditEvent(
      'Regulatory Status Updated',
      `Application ${appId} status transitioned to: ${status}${note ? ` (${note})` : ''}`,
      `STA-${appId}`
    );
  };

  const submitRectification = (rectId: string, responseDoc: string, explanation: string) => {
    setRectifications((prev) =>
      prev.map((r) => {
        if (r.id === rectId) {
          return {
            ...r,
            status: 'Submitted - Under Revalidation',
            replacementDocumentUploaded: responseDoc,
            explanationSubmitted: explanation,
          };
        }
        return r;
      })
    );
    // Simulate auto revalidation
    addAuditEvent(
      'Deficiency Rectification Submitted',
      `Institution submitted replacement document: ${responseDoc}`,
      `RECT-${rectId}`
    );
    // Add notification to officer
    const newNotif: NotificationItem = {
      id: `NOTIF-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString('en-IN') + ' IST',
      priority: 'Action Required',
      title: 'Rectification Evidence Submitted',
      message: `Aryabhatta Institute uploaded ${responseDoc} in response to ${rectId}. Revalidation initiated.`,
      applicationId: 'APP-2026-1042',
      institutionName: 'Aryabhatta Institute of Technology',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const resolveAnomaly = (anomalyId: string) => {
    setAnomalies((prev) =>
      prev.map((a) => (a.id === anomalyId ? { ...a, status: 'Officer Resolved' } : a))
    );
    addAuditEvent(
      'AI Finding Evaluated',
      `Officer reviewed and marked anomaly ${anomalyId} as evaluated with regulatory justification recorded.`,
      anomalyId
    );
  };

  const runSimulatedUpload = (fileData: Partial<DocumentItem>) => {
    const newDoc: DocumentItem = {
      id: `DOC-NEW-${Date.now().toString().slice(-4)}`,
      applicationId: selectedApplicationId || selectedApplication.id,
      category: fileData.category || 'Fire Safety Certificate',
      fileName: fileData.fileName || 'Uploaded_Document_Evidence.pdf',
      fileFormat: fileData.fileFormat || 'PDF',
      fileSize: fileData.fileSize || '2.1 MB',
      uploadDate: new Date().toLocaleString('en-IN') + ' IST',
      certificateNumber: fileData.certificateNumber || 'DFS/ND/2026/91823',
      issuingAuthority: fileData.issuingAuthority || 'Delhi Fire Service',
      issueDate: '15 March 2026',
      expiryDate: '14 March 2027',
      extractionConfidence: 98.7,
      verificationStatus: 'VERIFIED',
      verificationSource: 'Authorized Issuing Authority API',
      verificationTimestamp: new Date().toLocaleTimeString('en-IN') + ' IST',
      sourceDetails: 'Queried State Authority portal. Valid until March 2027.',
      extractedFields: [
        { label: 'Document Name', value: fileData.category || 'Fire Safety Certificate', confidence: 99.4, verified: true },
        { label: 'Certificate Number', value: fileData.certificateNumber || 'DFS/ND/2026/91823', confidence: 98.9, verified: true },
        { label: 'Institution Name', value: selectedApplication.institutionName, confidence: 99.1, verified: true },
        { label: 'Validity Period', value: '15 March 2026 to 14 March 2027 (Active)', confidence: 98.7, verified: true },
      ],
    };

    setDocuments((prev) => [newDoc, ...prev]);

    // Update application count
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === selectedApplicationId) {
          return {
            ...app,
            documentsSubmittedCount: Math.min(app.documentsRequiredCount, app.documentsSubmittedCount + 1),
            documentsVerifiedCount: app.documentsVerifiedCount + 1,
            expiredDocumentsCount: Math.max(0, app.expiredDocumentsCount - 1),
          };
        }
        return app;
      })
    );

    addAuditEvent(
      'Document Intelligence Pipeline Executed',
      `Classified, extracted 4 fields, and authenticated ${newDoc.fileName} against Issuing Authority API`,
      newDoc.id
    );
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentUser,
        login,
        logout,
        switchUserRole,
        currentRole,
        setCurrentRole,
        currentView,
        setCurrentView,
        hasPermission,
        selectedApplicationId,
        setSelectedApplicationId,
        hasSelectedApplication,
        openApplication,
        clearSelectedApplication,
        tasks,
        updateTaskStatus,
        officerNotes,
        addOfficerNote,
        lastVisitedCase,
        saveAndContinueLater,
        saveToast,
        dismissSaveToast,
        applicationListFilters,
        setApplicationListFilters,
        resetApplicationListFilters,
        isGlobalSearchOpen,
        setIsGlobalSearchOpen,
        isSahayakDrawer,
        setIsSahayakDrawer,
        selectedInstitutionId,
        setSelectedInstitutionId,
        applications,
        institutions,
        documents,
        crossVerifications,
        complianceRules,
        anomalies,
        infrastructure,
        auditEvents,
        notifications,
        rectifications,
        isDemoActive,
        setIsDemoActive,
        isCopilotOpen,
        setIsCopilotOpen,
        isReportOpen,
        setIsReportOpen,
        isUploadOpen,
        setIsUploadOpen,
        isRectificationOpen,
        setIsRectificationOpen,
        addCustomRule,
        updateApplicationStatus,
        submitRectification,
        addAuditEvent,
        markNotificationRead,
        resolveAnomaly,
        runSimulatedUpload,
        selectedApplication,
        selectedInstitution,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
