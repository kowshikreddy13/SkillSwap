
import React from 'react';
import { AppView, User } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  user: User;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, setIsOpen, user, onLogout }) => {
  const menuItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: AppView.MARKETPLACE, label: 'Marketplace', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
    { id: AppView.SWAP, label: 'Match & Swap', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4' },
    { id: AppView.CHAT, label: 'Messages', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
    { id: AppView.LEARNING_HUB, label: 'Learning Hub', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: AppView.COMMUNITY, label: 'Community', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  ];

  return (
    <div className="h-full glass-card border-r border-slate-200 dark:border-white/5 flex flex-col transition-colors">
      <div className="p-8 flex items-center justify-between">
        <div className={`flex items-center space-x-3 ${!isOpen && 'hidden'}`}>
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-100 dark:shadow-indigo-900/20">
            S
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800 dark:text-white">SkillSwap</span>
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all hover:rotate-180 duration-500"
        >
          <svg className="w-6 h-6 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M11 19l-7-7 7-7m8 14l-7-7 7-7" : "M13 5l7 7-7 7M5 5l7 7-7 7"} />
          </svg>
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-indigo-900/40 hover:scale-[1.02] active:scale-95' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-white/5 hover:text-indigo-600 dark:hover:text-brandLime hover:translate-x-1 active:scale-95'
              }`}
            >
              {/* Subtle shimmer effect on hover for non-active buttons */}
              {!isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none"></div>
              )}
              
              <svg 
                className={`w-6 h-6 shrink-0 transition-all duration-300 ${
                  isActive 
                    ? 'text-white scale-110' 
                    : 'text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-brandLime group-hover:scale-110 group-hover:rotate-6'
                }`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              
              {isOpen && (
                <span className={`text-sm font-bold tracking-tight transition-all duration-300 ${
                  !isActive && 'group-hover:translate-x-1'
                }`}>
                  {item.label}
                </span>
              )}

              {/* Decorative side bar for active/hover states */}
              <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-3/5 rounded-r-full transition-all duration-300 ${
                isActive ? 'bg-white scale-y-100' : 'bg-indigo-600 dark:bg-brandLime scale-y-0 group-hover:scale-y-100'
              }`}></div>
            </button>
          );
        })}
      </nav>

      {isOpen && (
        <div className="p-6 m-4 rounded-[2rem] bg-indigo-600 text-white shadow-2xl shadow-indigo-200 dark:shadow-indigo-900/40 group cursor-default transition-all hover:shadow-indigo-500/30 hover:scale-[1.01]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] group-hover:tracking-[0.25em] transition-all">Level {user.level}</span>
            <span className="text-[10px] opacity-70">{user.points} XP</span>
          </div>
          <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white group-hover:animate-pulse" style={{ width: '65%' }}></div>
          </div>
          <p className="mt-3 text-[9px] font-black opacity-60 uppercase text-center tracking-widest group-hover:opacity-100 transition-opacity">Master Scholar in Training</p>
        </div>
      )}

      <div className="p-4 border-t border-slate-100 dark:border-white/5 space-y-2">
        <button 
          onClick={() => setView(AppView.PROFILE)}
          className={`flex items-center space-x-3 w-full p-2 rounded-2xl transition-all group ${
            !isOpen ? 'justify-center' : ''
          } hover:bg-white dark:hover:bg-white/10 hover:shadow-lg dark:hover:shadow-none hover:shadow-slate-100 hover:-translate-y-1 active:scale-95`}
        >
          <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-2xl ring-2 ring-indigo-100 dark:ring-white/10 object-cover group-hover:ring-indigo-400 dark:group-hover:ring-brandLime transition-all" />
          {isOpen && (
            <div className="text-left overflow-hidden">
              <p className="text-sm font-black text-slate-800 dark:text-white truncate leading-none mb-1 group-hover:text-indigo-600 dark:group-hover:text-brandLime transition-colors">
                {user.name}
              </p>
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest truncate group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
                My Portfolio
              </p>
            </div>
          )}
        </button>
        
        <button 
          onClick={onLogout}
          className={`flex items-center space-x-4 w-full p-3 rounded-2xl text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all hover:translate-x-1 active:scale-95 ${!isOpen && 'justify-center'}`}
        >
          <svg className="w-6 h-6 shrink-0 transition-transform group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          {isOpen && <span className="text-sm font-bold tracking-tight">Sign Out</span>}
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
};

export default Sidebar;
