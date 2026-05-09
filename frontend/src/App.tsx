import { useState, useEffect } from 'react';
import { AppProvider, useAppContext } from './store/context';
import { MainLayout } from './layouts/MainLayout';
import { ChatFeature } from './features/ChatFeature';
import { DashboardFeature } from './features/DashboardFeature';
import { HistoryFeature } from './features/HistoryFeature';
import { AuthFeature } from './features/AuthFeature';

function AppContent() {
  const { state } = useAppContext();
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard' | 'history'>('chat');

  useEffect(() => {
    if (!state.currentUser) {
      document.title = 'Catat AI';
      return;
    }
    const titleMap = {
      chat: 'Chat',
      dashboard: 'Dashboard',
      history: 'History'
    };
    document.title = `Catat AI - ${titleMap[activeTab]}`;
  }, [activeTab, state.currentUser]);

  if (!state.currentUser) {
    return <AuthFeature />;
  }

  return (
    <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'chat' && <ChatFeature />}
      {activeTab === 'dashboard' && <DashboardFeature onNavigate={setActiveTab} />}
      {activeTab === 'history' && <HistoryFeature />}
    </MainLayout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
