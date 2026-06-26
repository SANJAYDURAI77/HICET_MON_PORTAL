
import React from 'react';
import { Role } from '../types';

interface NavigationProps {
  onNav: (page: string) => void;
  currentPage: string;
  role: Role;
  onRoleChange: (role: Role) => void;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onNav, currentPage, role, isAuthenticated, onLogout }) => {
  return (
    <nav className="fixed top-0 w-full z-[100] glass border-b border-white/5 h-24 flex items-center">
      <div className="max-w-[1600px] mx-auto w-full px-8 flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onNav('landing')}>
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition duration-500">
            <span className="text-white font-extrabold text-2xl">H</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white leading-none">HiCET AI</span>
            <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-[0.3em] mt-1">Excellence Hub</span>
          </div>
        </div>
        
        <div className="flex items-center gap-12">
          <div className="hidden lg:flex items-center space-x-10">
            <button onClick={() => onNav('landing')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition ${currentPage === 'landing' ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Home</button>
            <button onClick={() => onNav('dashboard')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition ${currentPage === 'dashboard' ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Dashboard</button>
            {isAuthenticated && role === Role.STUDENT && (
              <button onClick={() => onNav('dashboard')} className={`text-[10px] font-black uppercase tracking-[0.2em] transition text-slate-400 hover:text-white`}>LMS Hub</button>
            )}
          </div>

          <div className="h-10 w-[1px] bg-white/10 hidden md:block"></div>

          <div className="flex items-center gap-6">
            {!isAuthenticated ? (
              <button 
                onClick={() => onNav('login')}
                className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-500 transition active:scale-95"
              >
                Sign In
              </button>
            ) : (
              <div className="flex items-center gap-6">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-black text-white tracking-tight">Active Session</span>
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest">{role} Privilege</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="glass p-3 rounded-xl text-slate-400 hover:text-rose-400 border border-white/5 hover:border-rose-500/30 transition group"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
