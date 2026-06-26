
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Navigation from './components/Navigation';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import { Role, UserProfile } from './types';

/**
 * StayOnTrack AI - Core Application Controller (Prototype Mode)
 * Logic: Strictly state-based (isLoggedIn, user, currentPage)
 */
const App: React.FC = () => {
  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('landing'); // 'landing', 'login', 'dashboard'
  const [loading, setLoading] = useState<boolean>(false);

  // Debugging console logs for prototype tracking
  useEffect(() => {
    console.log("[StayOnTrack AI] App State Update:", { 
      isLoggedIn, 
      currentPage, 
      role: user?.role,
      user: user?.name 
    });
  }, [isLoggedIn, user, currentPage]);

  const handleLogin = (profile: UserProfile) => {
    console.log("[StayOnTrack AI] Initiating Login for:", profile.name);
    setLoading(true);
    
    // Simulate institutional database latency
    setTimeout(() => {
      setUser(profile);
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
      setLoading(false);
      console.log("[StayOnTrack AI] Login Successful. Redirecting to Dashboard.");
    }, 800);
  };

  const handleLogout = () => {
    console.log("[StayOnTrack AI] Logging Out.");
    setIsLoggedIn(false);
    setUser(null);
    setCurrentPage('landing');
  };

  const navigateTo = (page: string) => {
    console.log("[StayOnTrack AI] Navigating to:", page);
    setCurrentPage(page);
  };

  // 1. Loading State UI
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center gap-6">
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-2xl shadow-indigo-500/20"></div>
        <div className="flex flex-col items-center gap-2">
           <p className="text-indigo-400 font-black tracking-[0.3em] uppercase text-[10px] animate-pulse">Syncing AIML Registry</p>
           <p className="text-slate-600 text-[8px] font-bold uppercase tracking-widest">Prototype Hub v1.0.0</p>
        </div>
      </div>
    );
  }

  // 2. Main Content Resolver (State-Based Routing)
  const renderView = () => {
    // If not logged in, only landing or login are allowed
    if (!isLoggedIn) {
      if (currentPage === 'login') {
        return <Login onLoginSuccess={handleLogin} />;
      }
      return <LandingPage onStart={() => navigateTo('login')} />;
    }

    // If logged in, prioritize dashboard or specific pages
    if (currentPage === 'dashboard') {
      if (!user) {
        console.error("[StayOnTrack AI] Critical Error: User state null while logged in.");
        return <Login onLoginSuccess={handleLogin} />;
      }

      switch (user.role) {
        case Role.ADMIN: 
          return <AdminDashboard />;
        case Role.TEACHER: 
          return <TeacherDashboard />;
        case Role.STUDENT: 
          return <StudentDashboard studentId={user.id} />;
        default: 
          return <StudentDashboard studentId={user.id} />;
      }
    }

    // Fallback for landing page while logged in
    return <LandingPage onStart={() => navigateTo('dashboard')} />;
  };

  return (
    <div className="min-h-screen bg-[#050505] font-sans antialiased selection:bg-indigo-500/30">
      {/* Permanent Overlay Elements */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,_rgba(99,102,241,0.05),transparent_50%)] z-0"></div>

      <Navigation 
        currentPage={currentPage} 
        onNav={navigateTo} 
        role={user?.role || Role.STUDENT}
        onRoleChange={() => {}} 
        isAuthenticated={isLoggedIn}
        onLogout={handleLogout}
      />
      
      <main className="relative z-10 transition-all duration-700">
        {renderView()}
      </main>

      <footer className="bg-black py-20 border-t border-white/5 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none"></div>
        <div className="max-w-[1400px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <span className="text-white font-black text-xl">H</span>
              </div>
              <span className="text-2xl font-black text-white tracking-tight">StayOnTrack AI</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-8 font-medium">
              Institutional predictive engine for persistence monitoring and retention analysis. 
              Built for Hindusthan College of Engineering and Technology.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Institutional Access</h4>
            <ul className="space-y-4 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
              <li className="hover:text-indigo-400 cursor-pointer transition">Admin Registry</li>
              <li className="hover:text-indigo-400 cursor-pointer transition">Mentor Portal</li>
              <li className="hover:text-indigo-400 cursor-pointer transition">Student Hub</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
              <li className="hover:text-indigo-400 cursor-pointer transition">XAI Logic Documentation</li>
              <li className="hover:text-indigo-400 cursor-pointer transition">Anna University Regulations</li>
              <li className="hover:text-indigo-400 cursor-pointer transition">Persistence Research</li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-8 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-[9px] font-bold uppercase tracking-widest">
           <span>&copy; 2024 Hindusthan Educational Institutions. All rights reserved.</span>
           <div className="flex gap-6">
              <span className="hover:text-indigo-400 cursor-pointer">Security Protocol</span>
              <span className="hover:text-indigo-400 cursor-pointer">Intervention Terms</span>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
