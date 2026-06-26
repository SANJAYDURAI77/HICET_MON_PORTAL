
import React, { useState } from 'react';
import { AIML_STUDENTS } from '../students';
import { MOCK_COURSES } from '../constants';

interface StudentDashboardProps {
  studentId: string;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ studentId }) => {
  // Resolve current student from identity registry
  const me = AIML_STUDENTS.find(s => s.id === studentId) || AIML_STUDENTS[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'lms' | 'doubts'>('overview');
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="pt-28 pb-12 px-8 bg-[#050505] min-h-screen">
      <div className="max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom duration-1000">
        
        {/* Profile Header Cluster */}
        <div className="flex flex-col md:flex-row gap-10 mb-16 items-center justify-between">
           <div className="flex items-center gap-10">
              <div className="relative group">
                 <img src={me.avatar} className="w-40 h-40 rounded-[56px] glass p-1.5 border-white/20 shadow-2xl group-hover:scale-105 transition duration-500" />
                 <div className="absolute -top-3 -right-3 bg-indigo-600 text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-xl border border-white/10">Active</div>
              </div>
              <div>
                 <h1 className="text-6xl font-black text-white tracking-tighter mb-2">{me.name}</h1>
                 <p className="text-indigo-400 font-bold uppercase tracking-[0.5em] text-xs flex items-center gap-3">
                   {me.rollNo} <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span> AIML HUB
                 </p>
              </div>
           </div>
           
           {/* Hub Navigation Cluster */}
           <div className="flex gap-4 glass p-2 rounded-[40px] border-white/5 bg-white/5">
              {['overview', 'lms', 'doubts'].map((t) => (
                <button 
                  key={t}
                  onClick={() => setActiveTab(t as any)}
                  className={`px-12 py-5 rounded-[32px] text-xs font-black uppercase tracking-widest transition-all duration-500 ${activeTab === t ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-500/30' : 'text-slate-500 hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
           </div>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Persistence Index Cluster */}
            <div className="glass p-16 rounded-[64px] border-white/5 flex flex-col justify-center items-center text-center bg-gradient-to-br from-white/[0.03] to-transparent shadow-2xl">
               <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.4em] mb-12">Persistence integrity v1.0</p>
               <div className="relative w-72 h-72">
                 <svg className="w-full h-full transform -rotate-90">
                   <circle cx="144" cy="144" r="130" stroke="currentColor" strokeWidth="20" fill="transparent" className="text-white/5" />
                   <circle cx="144" cy="144" r="130" stroke="currentColor" strokeWidth="20" fill="transparent" className={`${me.riskScore > 75 ? 'text-rose-500' : 'text-indigo-500'} transition-all duration-1000 ease-out`} strokeDasharray={816} strokeDashoffset={816 - (816 * (100 - me.riskScore)) / 100} strokeLinecap="round" />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-8xl font-black text-white tracking-tighter">{100 - me.riskScore}%</span>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-3">Stability Score</span>
                 </div>
               </div>
               <p className="mt-12 text-slate-400 text-xs font-medium leading-relaxed max-w-[260px]">
                 {me.riskScore < 30 
                  ? "Highly persistent academic trajectory. Continue maintaining current engagement metrics." 
                  : "Attention Required: Academic deviations detected in LMS engagement clusters."}
               </p>
            </div>

            {/* Metrics Cluster */}
            <div className="glass p-16 rounded-[64px] border-white/5 shadow-2xl">
               <h3 className="text-2xl font-black text-white mb-16 uppercase tracking-[0.2em]">Institutional Performance</h3>
               <div className="space-y-12">
                  <div className="flex justify-between items-end border-b border-white/5 pb-10 group cursor-default">
                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-indigo-400 transition">Attendance Cluster</span>
                     <span className="text-5xl font-black text-white">{me.attendance}%</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/5 pb-10 group cursor-default">
                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-indigo-400 transition">Credits Acquired</span>
                     <span className="text-5xl font-black text-white">{me.currentGPA}</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/5 pb-10 group cursor-default">
                     <span className="text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-indigo-400 transition">Engagement Cycle</span>
                     <span className="text-5xl font-black text-white">{me.lmsEngagement}h</span>
                  </div>
               </div>
            </div>

            {/* AI Assistant Cluster */}
            <div className="bg-white/[0.04] border border-white/10 p-16 rounded-[64px] flex flex-col items-center justify-center text-center group shadow-2xl relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-transparent"></div>
               <div className="w-28 h-28 bg-indigo-600 rounded-[44px] flex items-center justify-center mb-12 shadow-2xl group-hover:scale-110 transition duration-500 relative z-10">
                  <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
               </div>
               <h3 className="text-4xl font-black text-white mb-4 tracking-tighter relative z-10">Institutional AI</h3>
               <p className="text-slate-500 text-sm mb-16 font-medium leading-relaxed relative z-10 max-w-[280px]">Predictive analysis for graduation probability and study path optimization.</p>
               <button className="w-full bg-indigo-600 text-white font-black py-7 rounded-[36px] text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-indigo-500 transition-all relative z-10">INITIATE QUERY</button>
            </div>
          </div>
        )}

        {activeTab === 'lms' && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 animate-in fade-in zoom-in duration-700">
             {MOCK_COURSES.map(c => (
               <div key={c.id} className="glass rounded-[56px] overflow-hidden group cursor-pointer border-white/5 hover:border-indigo-500/50 transition-all duration-500 shadow-2xl" onClick={() => setActiveVideo(c.videoUrl)}>
                 <div className="aspect-video relative overflow-hidden bg-slate-900">
                   <img src={`https://img.youtube.com/vi/${c.videoUrl}/maxresdefault.jpg`} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" />
                   <div className="absolute inset-0 bg-indigo-600/60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                     <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                        <svg className="w-10 h-10 text-black ml-2" fill="currentColor" viewBox="0 0 20 20"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0L10 11.293l3.908-3.745c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615l-4.695 4.502c-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.787-0.335L4.516 9.163c-0.408-0.418-0.436-1.17 0-1.615z"></path></svg>
                     </div>
                   </div>
                 </div>
                 <div className="p-12">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-4">{c.instructor} • CORE HUB</p>
                    <h3 className="text-3xl font-black text-white mb-10 leading-tight tracking-tight group-hover:text-indigo-400 transition duration-500">{c.title}</h3>
                    <div className="flex justify-between items-center text-[10px] font-black uppercase text-slate-600 mb-4 tracking-widest">
                       <span>Syllabus Sync</span>
                       <span className="text-white">45%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-600" style={{ width: '45%' }}></div>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        )}

        {activeTab === 'doubts' && (
          <div className="max-w-4xl mx-auto glass p-20 rounded-[72px] border-white/5 animate-in zoom-in duration-700 shadow-2xl">
             <div className="flex items-center gap-8 mb-16">
                <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                   <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                </div>
                <div>
                   <h2 className="text-5xl font-black text-white tracking-tighter">Mentorship Bridge</h2>
                   <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">Institutional Support Chain • AIML Cluster</p>
                </div>
             </div>
             
             <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-8">Academic Specialty</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-[32px] px-10 py-7 text-white outline-none focus:ring-2 focus:ring-indigo-500 font-bold transition appearance-none">
                         <option className="bg-[#050505]">Advanced Data Structures</option>
                         <option className="bg-[#050505]">Neural Network Architectures</option>
                         <option className="bg-[#050505]">Discrete Mathematics</option>
                      </select>
                   </div>
                   <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-8">Institutional Priority</label>
                      <select className="w-full bg-white/5 border border-white/10 rounded-[32px] px-10 py-7 text-white outline-none focus:ring-2 focus:ring-indigo-500 font-bold transition appearance-none">
                         <option className="bg-[#050505]">Learning Resource Query</option>
                         <option className="bg-[#050505]">Mid-term Prep Friction</option>
                         <option className="bg-[#050505]">Critical Technical Query</option>
                      </select>
                   </div>
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-8">Query Specifics</label>
                   <textarea 
                     className="w-full bg-white/5 border border-white/10 rounded-[48px] px-12 py-12 text-white outline-none focus:ring-2 focus:ring-indigo-500 h-64 font-medium transition placeholder:text-slate-800"
                     placeholder="Clearly define the academic bottleneck you're experiencing. Our AI will route this to your specific subject matter mentor."
                   />
                </div>
                <button className="w-full bg-indigo-600 text-white font-black py-8 rounded-[40px] shadow-2xl hover:scale-[1.01] transition active:scale-95 uppercase tracking-[0.3em] text-xs shadow-indigo-500/20">
                   INITIATE INSTITUTIONAL BRIDGE
                </button>
             </div>
          </div>
        )}
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-8 sm:p-16">
           <div className="absolute inset-0 bg-black/98 backdrop-blur-3xl" onClick={() => setActiveVideo(null)}></div>
           <div className="relative w-full max-w-7xl aspect-video rounded-[64px] overflow-hidden glass-dark border border-white/10 shadow-2xl shadow-indigo-500/10">
              <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`} frameBorder="0" allowFullScreen></iframe>
           </div>
           <button onClick={() => setActiveVideo(null)} className="absolute top-12 right-12 text-white/30 hover:text-indigo-400 transition-all duration-300">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
           </button>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
