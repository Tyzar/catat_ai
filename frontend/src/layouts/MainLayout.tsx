import React from 'react';
import { MessageSquare, LayoutDashboard, History, LogOut, User } from 'lucide-react';
import { useAppContext } from '../store/context';

interface MainLayoutProps {
  children: React.ReactNode;
  activeTab: 'chat' | 'dashboard' | 'history';
  onTabChange: (tab: 'chat' | 'dashboard' | 'history') => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, activeTab, onTabChange }) => {
  const { state, dispatch } = useAppContext();

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/10 bg-surface/30">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-display">
            Catat AI
          </h1>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Chat" 
            active={activeTab === 'chat'} 
            onClick={() => onTabChange('chat')} 
          />
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => onTabChange('dashboard')} 
          />
          <NavItem 
            icon={<History size={20} />} 
            label="History" 
            active={activeTab === 'history'} 
            onClick={() => onTabChange('history')} 
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="px-4 py-2 flex items-center gap-3 mb-2 text-gray-400">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <User size={16} />
            </div>
            <span className="text-sm font-medium truncate">{state.currentUser?.username}</span>
          </div>
          <button 
            onClick={() => dispatch({ type: 'LOGOUT' })}
            className="flex items-center gap-3 w-full px-4 py-3 text-gray-500 hover:text-white transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>


      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {children}
        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-surface border-t border-white/10 flex items-center justify-around px-4 z-50">
          <MobileNavItem 
            icon={<MessageSquare size={20} />} 
            active={activeTab === 'chat'} 
            onClick={() => onTabChange('chat')} 
          />
          <MobileNavItem 
            icon={<LayoutDashboard size={20} />} 
            active={activeTab === 'dashboard'} 
            onClick={() => onTabChange('dashboard')} 
          />
          <MobileNavItem 
            icon={<History size={20} />} 
            active={activeTab === 'history'} 
            onClick={() => onTabChange('history')} 
          />
        </nav>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-primary/10 text-primary shadow-sm shadow-primary/10' : 'text-gray-400 hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const MobileNavItem = ({ icon, active, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-xl transition-all ${
      active ? 'text-primary' : 'text-gray-500'
    }`}
  >
    {icon}
  </button>
);
