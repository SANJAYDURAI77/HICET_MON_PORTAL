
import React from 'react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(99,102,241,0.12),transparent_70%)]"></div>
        
        <div className="max-w-7xl mx-auto px-8 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-8 rounded-full glass border border-indigo-500/30 text-indigo-400 text-xs font-bold tracking-[0.2em] uppercase animate-pulse">
            Next-Gen Academic Engine
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
            The Future of <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-indigo-500">Engineering Education</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-12 font-medium leading-relaxed opacity-80">
            Hindusthan College of Engineering and Technology (HiCET) presents an AI-integrated platform for retention prediction, LMS delivery, and real-time mentor connectivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={onStart}
              className="bg-indigo-600 text-white px-10 py-5 rounded-3xl text-lg font-black hover:bg-indigo-700 transition shadow-[0_20px_40px_-15px_rgba(99,102,241,0.5)] transform hover:-translate-y-1 active:scale-95 duration-300"
            >
              ACCESS CORE ENGINE
            </button>
            <button className="glass text-white px-10 py-5 rounded-3xl text-lg font-black hover:bg-white/10 transition border border-white/10 shadow-xl backdrop-blur-xl transform hover:-translate-y-1 active:scale-95 duration-300">
              INSTITUTIONAL TOUR
            </button>
          </div>
        </div>
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </section>

      {/* Feature Section */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "Predictive Analytics", 
              desc: "Deep-behavioral modeling to identify potential academic friction before it impacts performance.",
              icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            },
            { 
              title: "Doubt Routing", 
              desc: "Automated routing of technical doubts to specific subject matter experts via AI triage.",
              icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            },
            { 
              title: "LMS Hub", 
              desc: "Glassmorphic resource portal with real-time tracking and Anna University syllabus alignment.",
              icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332 0.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332 0.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332 0.477-4.5 1.253"
            }
          ].map((f, i) => (
            <div key={i} className="glass p-12 rounded-[48px] border border-white/5 hover:bg-white/5 transition-all duration-500 group">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 transition duration-500">
                <svg className="w-8 h-8 text-indigo-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={f.icon}></path></svg>
              </div>
              <h3 className="text-2xl font-black text-white mb-4 leading-tight">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
