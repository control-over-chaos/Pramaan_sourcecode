import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CaseHeaderBanner } from './components/CaseHeaderBanner';
import { GuidedDemoModal } from './components/GuidedDemoModal';
import { CopilotModal } from './components/CopilotModal';
import { DocumentUploadModal } from './components/DocumentUploadModal';
import { ValidationReportModal } from './components/ValidationReportModal';
import { RectificationModal } from './components/RectificationModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

// Views
import { DashboardView } from './views/DashboardView';
import { ApplicationsView } from './views/ApplicationsView';
import { ApplicationDetailView } from './views/ApplicationDetailView';
import { InstitutionProfileView } from './views/InstitutionProfileView';
import { DocumentIntelligenceView } from './views/DocumentIntelligenceView';
import { VerificationHubView } from './views/VerificationHubView';
import { ComplianceEngineView } from './views/ComplianceEngineView';
import { InfrastructureView } from './views/InfrastructureView';
import { AnomalyForensicsView } from './views/AnomalyForensicsView';
import { AttentionQueueView } from './views/AttentionQueueView';
import { AuditTrailView } from './views/AuditTrailView';
import { IntegrationsView } from './views/IntegrationsView';
import { AnalyticsView } from './views/AnalyticsView';
import { SecurityCenterView } from './views/SecurityCenterView';
import { ArchitectureView } from './views/ArchitectureView';
import { ImpactView } from './views/ImpactView';
import { LoginView } from './views/LoginView';

const UnauthorizedNotice: React.FC<{ viewName: string }> = ({ viewName }) => {
  const { currentRole, setCurrentView } = useApp();
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-8 text-center max-w-xl mx-auto shadow-sm space-y-4 my-12">
      <div className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
        <ShieldAlert className="w-6 h-6" />
      </div>
      <div className="space-y-1.5">
        <h2 className="text-base font-bold text-slate-900 dark:text-white font-display uppercase tracking-tight">
          Access Restricted — Authorization Notice
        </h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Your current authenticated role (<strong className="text-slate-800 dark:text-slate-200">{currentRole.replace('_', ' ')}</strong>) does not possess statutory permissions to access the <strong className="text-slate-700 dark:text-slate-300 capitalize">{viewName.replace('-', ' ')}</strong> module.
        </p>
      </div>
      <div className="pt-2">
        <button
          onClick={() => setCurrentView('overview')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold cursor-pointer transition-colors inline-flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return to Officer Workspace</span>
        </button>
      </div>
    </div>
  );
};

const MainLayout: React.FC = () => {
  const { currentView, isAuthenticated, hasPermission, hasSelectedApplication } = useApp();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  const isCaseModule =
    hasSelectedApplication &&
    [
      'application-detail',
      'document-intelligence',
      'verification-hub',
      'compliance-engine',
      'infrastructure',
      'ai-findings',
      'attention-queue',
      'audit-trail',
      'institution-profile',
    ].includes(currentView);

  const renderActiveView = () => {
    // Check role-based permission
    if (!hasPermission(currentView)) {
      return <UnauthorizedNotice viewName={currentView} />;
    }

    switch (currentView) {
      case 'overview':
        return <DashboardView />;
      case 'applications':
        return <ApplicationsView />;
      case 'application-detail':
        return <ApplicationDetailView />;
      case 'institution-profile':
        return <InstitutionProfileView />;
      case 'document-intelligence':
        return <DocumentIntelligenceView />;
      case 'verification-hub':
        return <VerificationHubView />;
      case 'compliance-engine':
        return <ComplianceEngineView />;
      case 'infrastructure':
        return <InfrastructureView />;
      case 'ai-findings':
        return <AnomalyForensicsView />;
      case 'attention-queue':
        return <AttentionQueueView />;
      case 'audit-trail':
        return <AuditTrailView />;
      case 'integrations':
        return <IntegrationsView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'security':
        return <SecurityCenterView />;
      case 'architecture':
        return <ArchitectureView />;
      case 'impact':
        return <ImpactView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-slate-50">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Contextual Case Banner when an application dossier is open */}
            {isCaseModule && <CaseHeaderBanner />}

            {/* Active Page View */}
            {renderActiveView()}
          </div>
        </main>
      </div>

      {/* Global Interactive Modals */}
      <GuidedDemoModal />
      <CopilotModal />
      <GlobalSearchModal />
      <DocumentUploadModal />
      <ValidationReportModal />
      <RectificationModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
