
import React, { useState } from 'react';
import { AIML_STUDENTS } from '../students';
import { StudentData } from '../types';
import StudentDetails from './StudentDetails';

const AdminDashboard: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);

  const filtered = AIML_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  const highRisk = AIML_STUDENTS.filter(s => s.riskScore > 75).length;

  return (
    <div className="pt-28 pb-12 px-8 min-h-screen bg-[#050505]">
      <div className="max-w-[1600px] mx-auto animate-in fade-in duration-1000">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
           <div>
              <h1 className="text-6xl font-black text-white tracking-tighter">AIML Persistence</h1>
              <p className="text-indigo-400 font-bold text-xs uppercase tracking-[0.4em] mt-3">Batch Registry • Hindusthan Engineering</p>
           </div>
           <div className="relative w-full lg:w-96">
              <input 
                 type="text" 
                 placeholder="Search AIML Batch..." 
                 className="w-full glass border-white/10 px-8 py-5 rounded-3xl text-white outline-none focus:ring-2 focus:ring-indigo-500 font-medium placeholder:text-slate-800"
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
              />
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total AIML Batch', value: '63', color: 'indigo' },
            { label: 'Critical Risk', value: highRisk, color: 'rose' },
            { label: 'System Health', value: 'Optimal', color: 'emerald' },
            { label: 'Engine v1.0', value: 'Live', color: 'fuchsia' }
          ].map((s, i) => (
            <div key={i} className="glass p-10 rounded-[40px] border-white/5">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">{s.label}</p>
              <h3 className="text-5xl font-black text-white">{s.value}</h3>
            </div>
          ))}
        </div>

        <div className="glass rounded-[56px] overflow-hidden border-white/5 shadow-2xl">
           <div className="p-10 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
              <h3 className="text-2xl font-black text-white tracking-tight">Student Persistence Queue</h3>
              <span className="text-indigo-400 font-bold text-[10px] uppercase tracking-widest">63 Profiles Loaded</span>
           </div>
           <div className="overflow-y-auto max-h-[700px]">
              <table className="w-full text-left">
                 <thead>
                    <tr className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-white/5 bg-white/[0.01]">
                       <th className="px-10 py-6">Identity Profile</th>
                       <th className="px-10 py-6">Risk Factor</th>
                       <th className="px-10 py-6">Attendance</th>
                       <th className="px-10 py-6">Current GPA</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {filtered.map(s => (
                      <tr 
                       key={s.id} 
                       className="hover:bg-indigo-600/5 transition cursor-pointer group"
                       onClick={() => setSelectedStudent(s)}
                      >
                         <td className="px-10 py-6 flex items-center gap-5">
                            <img src={s.avatar} className="w-14 h-14 rounded-2xl border border-white/10 p-0.5" />
                            <div>
                               <p className="text-white font-black text-lg group-hover:text-indigo-400 transition">{s.name}</p>
                               <p className="text-[10px] text-slate-500 font-bold uppercase">{s.rollNo}</p>
                            </div>
                         </td>
                         <td className="px-10 py-6">
                            <div className="flex flex-col gap-2">
                               <div className="flex justify-between items-center w-32">
                                  <span className="text-xs font-black text-white">{s.riskScore}%</span>
                                  <span className={`text-[8px] font-black uppercase ${s.riskScore > 75 ? 'text-rose-400' : 'text-emerald-400'}`}>
                                    {s.riskScore > 75 ? 'Critical' : 'Stable'}
                                  </span>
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

      {selectedStudent && (
        <StudentDetails student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      )}
    </div>
  );
};

export default AdminDashboard;
