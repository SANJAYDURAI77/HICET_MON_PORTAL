
import React, { useState } from 'react';
import { MOCK_STUDENTS } from '../constants';
import { StudentData, Role } from '../types';
import StudentDetails from './StudentDetails';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';

interface DashboardProps {
  role: Role;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);
  const [search, setSearch] = useState('');

  const highRiskStudents = MOCK_STUDENTS.filter(s => s.riskScore > 70);
  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.department.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 15);

  const stats = [
    { label: 'Total Enrollment', value: '3,450', change: '+2.4%', color: 'indigo' },
    { label: 'Avg Attendance', value: '82%', change: '+1.2%', color: 'emerald' },
    { label: 'Critical Flags', value: highRiskStudents.length.toString(), change: '+4', color: 'rose' },
    { label: 'Engagement', value: 'High', change: '+12%', color: 'fuchsia' },
  ];

  return (
    <div className="pt-28 pb-12 px-8 min-h-screen bg-[#050505]">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h1 className="text-5xl font-extrabold text-white tracking-tighter">
              {role === Role.ADMIN ? 'Institutional Intelligence' : role === Role.TEACHER ? 'Academic Mentor View' : 'My Performance'}
            </h1>
            <p className="text-indigo-400 font-medium mt-2">Real-time predictive monitoring for HiCET Excellence.</p>
          </div>
          <div className="flex gap-4">
             <input 
                type="text" 
                placeholder="Search repository..." 
                className="bg-white/5 border border-white/10 px-6 py-3 rounded-2xl w-80 text-sm focus:ring-2 focus:ring-indigo-500 transition outline-none text-white"
                value={search}
                onChange={e => setSearch(e.target.value)}
             />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="glass p-8 rounded-[32px] group hover:bg-white/5 transition-all duration-500">
               <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mb-4">{stat.label}</p>
               <div className="flex items-end justify-between">
                 <h3 className="text-4xl font-black text-white">{stat.value}</h3>
                 <span className={`text-xs font-bold px-3 py-1 rounded-full bg-${stat.color}-500/10 text-${stat.color}-400 border border-${stat.color}-500/20`}>
                   {stat.change}
                 </span>
               </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main List */}
          <div className="lg:col-span-8 glass rounded-[40px] overflow-hidden">
            <div className="p-8 flex justify-between items-center border-b border-white/5">
               <h3 className="text-xl font-bold text-white">Student Persistence Queue</h3>
               <button className="text-xs font-bold text-indigo-400 uppercase tracking-widest hover:text-indigo-300">Detailed Report &rarr;</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase font-bold text-slate-500 tracking-widest border-b border-white/5">
                    <th className="px-8 py-5">Student / Department</th>
                    <th className="px-6 py-5">Risk Factor</th>
                    <th className="px-6 py-5">Engagement</th>
                    <th className="px-6 py-5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredStudents.map((s) => (
                    <tr 
                      key={s.id} 
                      className="group hover:bg-white/[0.02] transition cursor-pointer"
                      onClick={() => setSelectedStudent(s)}
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                           <img src={s.avatar} className="w-12 h-12 rounded-2xl bg-slate-800 p-0.5 border border-white/10" />
                           <div>
                             <p className="font-bold text-white group-hover:text-indigo-400 transition">{s.name}</p>
                             <p className="text-xs text-slate-500">{s.department}</p>
                           </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                           <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden max-w-[100px]">
                              <div className={`h-full rounded-full ${s.riskScore > 70 ? 'bg-rose-500' : s.riskScore > 40 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${s.riskScore}%` }}></div>
                           </div>
                           <span className="text-sm font-black text-white">{s.riskScore}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                         <span className={`text-[10px] font-bold px-3 py-1 rounded-lg ${s.lmsEngagement > 12 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                           {s.lmsEngagement}h/wk Active
                         </span>
                      </td>
                      <td className="px-6 py-5">
                         <button className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:bg-indigo-600 transition group-hover:border-indigo-500">
                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass p-8 rounded-[40px]">
               <h3 className="text-lg font-bold text-white mb-6">Risk Trend Analysis</h3>
               <div className="h-48">
                 <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={Array.from({length: 10}).map((_, i) => ({ val: Math.random() * 100 }))}>
                     <defs>
                       <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                         <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                       </linearGradient>
                     </defs>
                     <Area type="monotone" dataKey="val" stroke="#6366f1" fillOpacity={1} fill="url(#colorVal)" strokeWidth={3} />
                   </AreaChart>
                 </ResponsiveContainer>
               </div>
               <div className="mt-8 space-y-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Critical Priority</p>
                     <p className="text-lg font-black text-rose-400">42 Students at Risk</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                     <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Retention Success</p>
                     <p className="text-lg font-black text-emerald-400">92% Month-over-Month</p>
                  </div>
               </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-fuchsia-900 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
               <div className="relative z-10">
                 <h3 className="text-2xl font-black text-white leading-tight">AI Agent Deployment</h3>
                 <p className="text-indigo-200 text-sm mt-3 opacity-80">Trigger personalized academic interventions via student portals automatically.</p>
                 <button className="mt-8 w-full bg-white text-indigo-900 font-black py-4 rounded-2xl hover:bg-indigo-50 transition shadow-xl">
                   INITIATE BULK ACTION
                 </button>
               </div>
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                  <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 10-2 0v1a1 1 0 102 0zm6.536-1.464a1 1 0 10-1.414-1.414l-.707.707a1 1 0 101.414 1.414l.707-.707zM10 18a1 1 0 100-2h-1a1 1 0 100 2h1z"></path></svg>
               </div>
            </div>
          </div>

        </div>
      </div>

      {selectedStudent && (
        <StudentDetails student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      )}
    </div>
  );
};

export default Dashboard;
