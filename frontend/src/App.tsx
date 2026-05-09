import React, { useState } from 'react';
import { AppProvider } from './store/context';
import { MainLayout } from './layouts/MainLayout';
import { ChatFeature } from './features/ChatFeature';
import { DashboardFeature } from './features/DashboardFeature';
import { HistoryFeature } from './features/HistoryFeature';

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard' | 'history'>('chat');

  return (
    <AppProvider>
      <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
        {activeTab === 'chat' && <ChatFeature />}
        {activeTab === 'dashboard' && <DashboardFeature />}
        {activeTab === 'history' && <HistoryFeature />}
      </MainLayout>
    </AppProvider>
  );
}

export default App;
