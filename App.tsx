
import React, { useState, useEffect } from 'react';
import { AppView, User } from './types';
import { MOCK_USER } from './constants';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import MatchSwap from './pages/MatchSwap';
import Chat from './pages/Chat';
import Profile from './pages/Profile';
import Community from './pages/Community';
import LearningHub from './pages/LearningHub';
import Auth from './pages/Auth';
import { getToken, clearToken, getMe } from './services/api';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [user, setUser] = useState<User>(MOCK_USER);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [authLoading, setAuthLoading] = useState(true);

  // On app start, check if a valid token exists and auto-login
  useEffect(() => {
    const autoLogin = async () => {
      const token = getToken();
      if (token) {
        try {
          const me = await getMe();
          setUser({ ...me, id: me._id || me.id });
          setIsLoggedIn(true);
        } catch {
          clearToken();
        }
      }
      setAuthLoading(false);
    };
    autoLogin();
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    clearToken();
    setIsLoggedIn(false);
    setUser(MOCK_USER);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 font-semibold text-sm">Connecting to SkillSwap...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard user={user} setView={setCurrentView} />;
      case AppView.MARKETPLACE:
        return <Marketplace user={user} />;
      case AppView.SWAP:
        return <MatchSwap user={user} />;
      case AppView.CHAT:
        return <Chat user={user} />;
      case AppView.PROFILE:
        return <Profile user={user} onUserUpdate={setUser} />;
      case AppView.COMMUNITY:
        return <Community />;
      case AppView.LEARNING_HUB:
        return <LearningHub user={user} />;
      default:
        return <Dashboard user={user} setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent overflow-hidden text-slate-900 dark:text-slate-100">
      {/* Sidebar - Desktop */}
      <div className={`hidden md:block transition-all duration-500 ease-in-out ${isSidebarOpen ? 'w-64' : 'w-24'}`}>
        <Sidebar 
          currentView={currentView} 
          setView={setCurrentView} 
          isOpen={isSidebarOpen} 
          setIsOpen={setIsSidebarOpen}
          user={user}
          onLogout={handleLogout}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar 
          user={user} 
          currentView={currentView} 
          setView={setCurrentView} 
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
