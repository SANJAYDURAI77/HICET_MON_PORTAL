
import React, { useState } from 'react';
import { MOCK_TEACHERS } from '../constants';
import { AIML_STUDENTS } from '../students';

const TeacherDashboard: React.FC = () => {
  const prof = MOCK_TEACHERS[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'resources'>('overview');

  // Logic for derived metrics
  const myStudents = AIML_STUDENTS.filter(s => s.assignedTeacherId === prof.id);
  const highRiskCount = myStudents.filter(s => s.riskScore > 75).length;
  const moderateRiskCount = myStudents.filter(s => s.riskScore > 40 && s.riskScore <= 75).length;

  const todaySchedule = [
    { id: 1, time: '09:00 AM', subject: 'Neural Networks (Theory)', room: 'LHC-102', batch: 'AIML-A' },
    { id: 2, time: '11:15 AM', subject: 'Machine Learning Lab', room: 'Computing Lab 4', batch: 'AIML-B' },
    { id: 3, time: '01:30 PM', subject: 'Academic Mentorship', room: 'Office 402', batch: 'Group 4' },
    { id: 4, time: '03:00 PM', subject: 'Deep Learning Seminar', room: 'Seminar Hall 1', batch: 'AIML-A' },
  ];

  const timetable = [
    { day: 'MON', slots: ['Neural Nets', 'ML Lab', 'Free', 'Mentorship'] },
    { day: 'TUE', slots: ['Free', 'Deep Learning', 'ML Lab', 'Seminar'] },
    { day: 'WED', slots: ['ML Lab', 'Neural Nets', 'Free', 'Meeting'] },
    { day: 'THU', slots: ['Deep Learning', 'Free', 'Neural Nets', 'Lab'] },
    { day: 'FRI', slots: ['Mentorship', 'Lab', 'Deep Learning', 'Free'] },
  ];

  const workload = [
    { label: 'Teaching Hours', current: 18, total: 24, color: 'bg-indigo-500' },
    { label: 'Mentorship', current: 5, total: 8, color: 'bg-fuchsia-500' },
    { label: 'Administrative', current: 3, total: 5, color: 'bg-emerald-500' },
  ];

  return (
    <div className="pt-28 pb-12 px-8 min-h-screen bg-[#050505] text-white">
      <div className="max-w-[1600px] mx-auto animate-in fade-in duration-1000">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
           <div>
              <h1 className="text-6xl font-black tracking-tighter">Faculty Command</h1>
              <p className="text-indigo-400 font-bold text-xs uppercase tracking-[0.4em] mt-3">Institutional Mentor Dashboard • Batch 2021-25</p>
           </div>
           
           <div className="flex gap-4 glass p-1.5 rounded-[28px] border-white/5">
              {['overview', 'students', 'resources'].map(t => (
                <button 
                  key={t}
                  onClick={() => setActiveTab(t as any)}
                  className={`px-10 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${activeTab === t ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-500 hover:text-white'}`}
                >
                  {t}
                </button>
              ))}
           </div>
        </div>

        {activeTab === 'overview' && (
          <div className="grid grid-cols-12 gap-8">
            
            {/* 1. Profile Overview (Span 3) */}
            <div className="col-span-12 lg:col-span-3 space-y-8">
              <div className="glass p-10 rounded-[48px] border-white/5 bg-gradient-to-br from-white/[0.03] to-transparent shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition duration-700"></div>
                 <img src={prof.avatar} className="w-28 h-28 rounded-[36px] mb-8 border-2 border-white/10 p-1 relative z-10" />
                 <h2 className="text-3xl font-black tracking-tight mb-2">{prof.name}</h2>
                 <p className="text-indigo-400 font-bold text-[10px] uppercase tracking-widest mb-10">{prof.department} Department</p>
                 
                 <div className="space-y-5 mb-10">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                       <span className="text-slate-500">Exp / Rank</span>
                       <span className="text-white">{prof.experience}y / Senior Prof.</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                       <span className="text-slate-500">Employee ID</span>
                       <span className="text-white">HC-FT2109</span>
                    </div>
                 </div>

                 <div className="flex flex-wrap gap-2">
                    {prof.skills.map((s, i) => (
                      <span key={i} className="px-3 py-1.5 glass rounded-lg text-[9px] font-black uppercase text-indigo-300 border-white/5">{s}</span>
                    ))}
                 </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="glass p-10 rounded-[48px] border-white/5 space-y-4 shadow-xl">
                 <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Quick Command</h4>
                 <button className="w-full bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white px-6 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-indigo-500/20 text-left flex items-center justify-between group">
                    Upload Exam Marks <span className="opacity-0 group-hover:opacity-100 transition">→</span>
                 </button>
                 <button className="w-full bg-white/5 hover:bg-indigo-600 text-slate-400 hover:text-white px-6 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-white/5 text-left flex items-center justify-between group">
                    Schedule Extra Class <span className="opacity-0 group-hover:opacity-100 transition">→</span>
                 </button>
                 <button className="w-full bg-white/5 hover:bg-indigo-600 text-slate-400 hover:text-white px-6 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-white/5 text-left flex items-center justify-between group">
                    Generate Batch Report <span className="opacity-0 group-hover:opacity-100 transition">→</span>
                 </button>
              </div>
            </div>

            {/* 2. Central Analytics (Span 6) */}
            <div className="col-span-12 lg:col-span-6 space-y-8">
               
               {/* Workload Progress */}
               <div className="glass p-10 rounded-[48px] border-white/5 shadow-xl bg-white/[0.01]">
                  <div className="flex justify-between items-center mb-10">
                     <h3 className="text-xl font-black uppercase tracking-widest">Workload Analysis</h3>
                     <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Live Cycle Tracking</span>
                  </div>
                  <div className="space-y-8">
                    {workload.map((item, i) => (
                      <div key={i} className="space-y-3">
                         <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                            <span className="text-slate-500">{item.label}</span>
                            <span className="text-white">{item.current} / {item.total} hrs</span>
                         </div>
                         <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className={`h-full ${item.color} rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(99,102,241,0.5)]`} style={{ width: `${(item.current/item.total)*100}%` }}></div>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>

               {/* Weekly Timetable */}
               <div className="glass p-10 rounded-[48px] border-white/5 shadow-xl">
                  <h3 className="text-xl font-black uppercase tracking-widest mb-10">Institutional Calendar</h3>
                  <div className="grid grid-cols-5 gap-4">
                     {timetable.map((t, i) => (
                        <div key={i} className="flex flex-col gap-3">
                           <div className="text-center text-[10px] font-black text-indigo-400 py-2 glass rounded-xl mb-2">{t.day}</div>
                           {t.slots.map((slot, si) => (
                              <div key={si} className={`p-3 rounded-xl text-[9px] font-black text-center h-20 flex items-center justify-center transition hover:scale-105 cursor-default ${slot === 'Free' ? 'border border-white/5 text-slate-600' : 'bg-indigo-600/10 border border-indigo-500/20 text-indigo-200'}`}>
                                 {slot}
                              </div>
                           ))}
                        </div>
                     ))}
                  </div>
               </div>

               {/* Performance Metrics */}
               <div className="grid grid-cols-3 gap-6">
                  {[
                    { label: 'Persistence Rate', value: '94.2%', color: 'text-emerald-400' },
                    { label: 'Avg Improvement', value: '+12.5%', color: 'text-indigo-400' },
                    { label: 'AI Sync Index', value: 'Optimal', color: 'text-fuchsia-400' }
                  ].map((m, i) => (
                    <div key={i} className="glass p-8 rounded-[40px] text-center border-white/5">
                       <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-4">{m.label}</p>
                       <h4 className={`text-2xl font-black ${m.color}`}>{m.value}</h4>
                    </div>
                  ))}
               </div>
            </div>

            {/* 3. Right Sidebar (Span 3) */}
            <div className="col-span-12 lg:col-span-3 space-y-8">
               
               {/* Today's Schedule */}
               <div className="glass p-10 rounded-[48px] border-white/5 shadow-xl">
                  <h3 className="text-xl font-black uppercase tracking-widest mb-8">Daily Roadmap</h3>
                  <div className="space-y-6">
                    {todaySchedule.map((s) => (
                      <div key={s.id} className="relative pl-6 border-l border-white/10 py-1">
                        <div className="absolute top-2 -left-1.5 w-3 h-3 rounded-full bg-indigo-600 shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">{s.time}</p>
                        <h4 className="text-sm font-black text-white">{s.subject}</h4>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{s.room} • {s.batch}</p>
                      </div>
                    ))}
                  </div>
               </div>

               {/* Risk Monitoring */}
               <div className="glass p-10 rounded-[48px] border-rose-500/20 bg-rose-500/[0.02] shadow-xl">
                  <h3 className="text-xl font-black uppercase tracking-widest text-rose-400 mb-8">Risk Watch</h3>
                  <div className="flex flex-col gap-6">
                     <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">High Risk Flagged</span>
                        <span className="text-4xl font-black text-white">{highRiskCount}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Moderate Alert</span>
                        <span className="text-4xl font-black text-slate-400">{moderateRiskCount}</span>
                     </div>
                     <button className="w-full bg-rose-600/20 text-rose-400 font-black py-4 rounded-2xl text-[9px] uppercase tracking-widest hover:bg-rose-600 hover:text-white transition-all duration-300 shadow-lg">View At-Risk Students</button>
                  </div>
               </div>

               {/* Upcoming Meetings */}
               <div className="glass p-10 rounded-[48px] border-white/5 shadow-xl bg-gradient-to-t from-white/[0.01] to-transparent">
                  <h3 className="text-xl font-black uppercase tracking-widest mb-8">Upcoming Events</h3>
                  <div className="space-y-6">
                    {[
                      { title: 'Academic Council', date: 'TOMORROW 10AM' },
                      { title: 'Review Session', date: '25 OCT 2PM' }
                    ].map((e, i) => (
                      <div key={i} className="p-5 glass rounded-2xl border-white/5 bg-white/[0.01]">
                        <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1">{e.date}</p>
                        <h4 className="text-sm font-black text-white">{e.title}</h4>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

          </div>
        )}

        {activeTab === 'students' && (
           <div className="animate-in fade-in slide-in-from-bottom duration-700">
              <div className="glass rounded-[56px] overflow-hidden border-white/5 shadow-2xl">
                 <div className="p-10 border-b border-white/5 bg-white/[0.01] flex justify-between items-center">
                    <div>
                      <h3 className="text-3xl font-black tracking-tighter">Assigned Persistence Registry</h3>
                      <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Active Mentorship Queue • {myStudents.length} Students</p>
                    </div>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5">
                             <th className="px-10 py-6">Student Identity</th>
                             <th className="px-10 py-6">Risk Quotient</th>
                             <th className="px-10 py-6">Attendance</th>
                             <th className="px-10 py-6">Current GPA</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-white/5">
                          {myStudents.map(s => (
                             <tr key={s.id} className="hover:bg-indigo-600/5 transition cursor-pointer group">
                                <td className="px-10 py-6 flex items-center gap-5">
                                   <img src={s.avatar} className="w-14 h-14 rounded-2xl border border-white/10 p-0.5" />
                                   <div>
                                      <p className="text-white font-black text-lg group-hover:text-indigo-400 transition tracking-tight">{s.name}</p>
                                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{s.rollNo}</p>
                                   </div>
                                </td>
                                <td className="px-10 py-6">
                                   <div className="flex flex-col gap-2">
                                      <div className="flex justify-between items-center w-32">
                                         <span className="text-[10px] font-black text-white">{s.riskScore}%</span>
                                         <span className={`text-[8px] font-black uppercase ${s.riskScore > 75 ? 'text-rose-400' : 'text-emerald-400'}`}>{s.riskScore > 75 ? 'Critical' : 'Stable'}</span>
                                      </div>
                                      <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                                         <div className={`h-full rounded-full transition-all duration-1000 ${s.riskScore > 75 ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${s.riskScore}%` }}></div>
                                      </div>
                                   </div>
                                </td>
                                <td className="px-10 py-6 font-bold text-white text-lg">{s.attendance}%</td>
                                <td className="px-10 py-6 font-black text-white text-lg">{s.currentGPA}</td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
           </div>
        )}

        {activeTab === 'resources' && (
          <div className="h-96 flex items-center justify-center glass rounded-[56px] border-white/5 animate-pulse">
             <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-xs">Curriculum Repository Syncing...</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default TeacherDashboard;
