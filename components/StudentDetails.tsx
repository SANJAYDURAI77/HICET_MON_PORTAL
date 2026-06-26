
import React, { useState, useEffect } from 'react';
import { StudentData, PredictionResult } from '../types';
import { predictStudentRisk } from '../services/geminiService';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface StudentDetailsProps {
  student: StudentData;
  onClose: () => void;
}

const StudentDetails: React.FC<StudentDetailsProps> = ({ student, onClose }) => {
  const [analysis, setAnalysis] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const res = await predictStudentRisk(student);
      setAnalysis(res);
      setLoading(false);
    };
    fetchAnalysis();
  }, [student]);

  // Use student.attendance instead of attendanceRate to match StudentData interface
  const chartData = [
    { subject: 'Academic', value: (student.currentGPA / 4) * 100 },
    { subject: 'Attend', value: student.attendance },
    { subject: 'Engage', value: (student.lmsEngagement / 20) * 100 },
    { subject: 'Social', value: 80 },
    { subject: 'Stability', value: 100 - student.riskScore },
  ];

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 sm:p-12 overflow-y-auto">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-[1200px] bg-[#0c0c0d] rounded-[48px] border border-white/10 shadow-[0_0_100px_rgba(99,102,241,0.2)] overflow-hidden flex flex-col md:flex-row min-h-[700px]">
        {/* Left Side: Profile */}
        <div className="w-full md:w-[380px] bg-white/[0.02] p-10 border-r border-white/5 flex flex-col items-center">
           <button onClick={onClose} className="self-start mb-8 w-12 h-12 glass rounded-2xl flex items-center justify-center text-slate-500 hover:text-white transition">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
           </button>
           
           <div className="relative mb-8">
              <img src={student.avatar} alt={student.name} className="w-32 h-32 rounded-[40px] border-4 border-indigo-500/20 p-1 shadow-2xl" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 rounded-full border-4 border-[#0c0c0d]"></div>
           </div>

           <h2 className="text-3xl font-black text-white text-center tracking-tight mb-2">{student.name}</h2>
           <p className="text-indigo-400 font-bold text-xs uppercase tracking-widest text-center mb-8">{student.department}</p>
           
           <div className="w-full space-y-4 mb-10">
              <div className="glass p-4 rounded-2xl flex justify-between items-center border-white/5">
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">GPA</span>
                 <span className="text-white font-black">{student.currentGPA} / 4.0</span>
              </div>
              <div className="glass p-4 rounded-2xl flex justify-between items-center border-white/5">
                 <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Mentor</span>
                 <span className="text-white font-black text-xs">{student.assignedTeacher}</span>
              </div>
           </div>

           <div className="w-full flex-1">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mb-6 text-center">Engagement Matrix</h4>
              <div className="h-56 -mx-10">
                 <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                       <PolarGrid stroke="rgba(255,255,255,0.05)" />
                       <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 'bold' }} />
                       <Radar
                          name="Student"
                          dataKey="value"
                          stroke="#6366f1"
                          fill="#6366f1"
                          fillOpacity={0.2}
                          strokeWidth={3}
                       />
                    </RadarChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>

        {/* Right Side: AI Analytics */}
        <div className="flex-1 p-12 overflow-y-auto">
           {loading ? (
             <div className="h-full flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-indigo-400 font-black tracking-widest animate-pulse">GENERATING AI PERSISTENCE REPORT</p>
             </div>
           ) : analysis && (
             <div className="space-y-12 animate-in fade-in zoom-in duration-700">
                <div className="flex items-start justify-between">
                   <div>
                      <h3 className="text-4xl font-black text-white tracking-tighter mb-2">Predictive Synthesis</h3>
                      <p className="text-slate-500 font-medium">Explainable AI Model v4.2.1 • Last Updated Today</p>
                   </div>
                   <div className="text-right">
                      <div className={`inline-block px-4 py-1 rounded-lg text-[10px] font-black tracking-widest uppercase mb-2 ${
                        analysis.riskLevel === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 
                        analysis.riskLevel === 'WATCHLIST' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}>
                         {analysis.riskLevel} STATUS
                      </div>
                      <div className="text-6xl font-black text-white">{analysis.riskScore}%</div>
                      <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">Aggregate Risk</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                   <div className="space-y-10">
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Top Risk Drivers
                        </h4>
                        <div className="flex flex-wrap gap-3">
                           {analysis.primaryDrivers.map((d, i) => (
                             <div key={i} className="px-5 py-3 glass rounded-2xl border-white/10 text-white font-bold text-sm shadow-xl">
                                {d}
                             </div>
                           ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Model Explanation
                        </h4>
                        <div className="p-8 bg-white/[0.03] rounded-[32px] border border-white/5 relative group">
                           <div className="absolute top-4 left-4 text-4xl text-indigo-500/20 font-serif">"</div>
                           <p className="text-slate-300 leading-relaxed font-medium italic relative z-10">
                              {analysis.explanation}
                           </p>
                        </div>
                      </div>
                   </div>

                   <div className="glass p-10 rounded-[40px] border border-indigo-500/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] bg-gradient-to-br from-white/[0.02] to-transparent">
                      <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Strategic Intervention Plan
                      </h4>
                      <div className="space-y-6">
                         {analysis.interventionPlan.map((p, i) => (
                           <div key={i} className="flex gap-5 group">
                              <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0 text-indigo-400 font-black group-hover:bg-indigo-600 group-hover:text-white transition duration-500">
                                 {i + 1}
                              </div>
                              <p className="text-slate-300 text-sm font-semibold leading-relaxed group-hover:text-white transition">{p}</p>
                           </div>
                         ))}
                      </div>
                      <button className="w-full mt-12 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white font-black py-5 rounded-[24px] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 uppercase tracking-widest text-xs">
                        EXECUTE RETENTION PROTOCOL
                      </button>
                   </div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default StudentDetails;
