
import React from 'react';
import { Section } from '../types';
import { useApp } from '../App';

interface LayoutProps {
  children: React.ReactNode;
  activeSection: Section;
  setActiveSection: (s: Section) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeSection, setActiveSection }) => {
  const { t } = useApp();

  const navItems: { id: Section; icon: string; label: string }[] = [
    { id: 'home', icon: 'fa-house', label: t.home },
    { id: 'chronic', icon: 'fa-hand-holding-medical', label: "Care" },
    { id: 'doctor', icon: 'fa-user-md', label: "MD" },
    { id: 'coach', icon: 'fa-running', label: "Coach" },
    { id: 'chat', icon: 'fa-brain', label: "GPT-5" },
    { id: 'profile', icon: 'fa-user', label: "Profile" },
  ];

  return (
    <div className="min-h-screen pb-32 max-w-lg mx-auto bg-slate-50 dark:bg-slate-900 shadow-2xl flex flex-col relative overflow-hidden transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white text-sm shadow-lg shadow-blue-200 dark:shadow-none">
            <i className="fas fa-heartbeat"></i>
          </div>
          <h1 className="text-xl font-black text-slate-900 dark:text-white mx-2 tracking-tight">{t.appName}</h1>
        </div>
        <div className="flex space-x-2 rtl:space-x-reverse">
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-200 transition-colors">
            <i className="fas fa-magnifying-glass text-slate-400 dark:text-slate-500 text-xs"></i>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 cursor-pointer hover:bg-slate-200 transition-colors">
            <i className="fas fa-bell text-slate-400 dark:text-slate-500 text-xs"></i>
          </div>
        </div>
      </header>

      <main className="flex-1 p-5 overflow-y-auto scrollbar-hide">
        {children}
      </main>

      <div className="fixed bottom-20 left-0 right-0 text-center pointer-events-none z-40">
        <span className="text-[10px] font-bold text-slate-300 dark:text-slate-700 tracking-widest uppercase">made by mohamed elshamy</span>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-100 dark:border-slate-800 px-4 py-4 flex justify-around items-center z-50 shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`flex flex-col items-center transition-all ${
              activeSection === item.id 
                ? 'text-blue-600 scale-105' 
                : 'text-slate-400 dark:text-slate-500 hover:text-slate-600'
            }`}
          >
            <i className={`fas ${item.icon} text-lg mb-1`}></i>
            <span className={`text-[8px] font-black uppercase tracking-tighter ${activeSection === item.id ? 'opacity-100' : 'opacity-0'}`}>
              {item.label}
            </span>
            {activeSection === item.id && (
              <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5"></div>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
