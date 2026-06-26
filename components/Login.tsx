
import React, { useState } from 'react';
import { Role, UserProfile } from '../types';
import { AIML_STUDENTS } from '../students';

interface LoginProps {
  onLoginSuccess: (user: UserProfile) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role>(Role.STUDENT);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[StayOnTrack AI] Attempting local auth for:", email, "as", selectedRole);
    setIsLoading(true);

    // Mock validation logic
    setTimeout(() => {
      let identity: UserProfile;

      if (selectedRole === Role.ADMIN) {
        identity = { 
          id: 'admin-1', 
          name: 'HiCET Admin Console', 
          role: Role.ADMIN, 
          email: 'admin@hicet.ac.in' 
        };
      } else if (selectedRole === Role.TEACHER) {
        identity = { 
          id: 'teacher-1', 
          name: 'Dr. Arulmani S.', 
          role: Role.TEACHER, 
          email: 'arulmani@hicet.ac.in' 
        };
      } else {
        // Find matching student by name/email fragment or fallback to first
        const studentSearch = email.split('@')[0].toLowerCase().replace(/\./g, ' ');
        const matchedStudent = AIML_STUDENTS.find(s => 
          s.name.toLowerCase().includes(studentSearch) || 
          s.rollNo.toLowerCase().includes(studentSearch)
        ) || AIML_STUDENTS[0];

        identity = { 
          id: matchedStudent.id, 
          name: matchedStudent.name, 
          role: Role.STUDENT, 
          email: `${matchedStudent.name.toLowerCase().replace(/\s/g, '.')}@hicet.ac.in` 
        };
      }

      console.log("[StayOnTrack AI] Identity resolved:", identity.name);
      onLoginSuccess(identity);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden px-6">
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      
      <div className="glass w-full max-w-lg p-12 rounded-[64px] border border-white/10 shadow-2xl relative z-10 text-center animate-in fade-in zoom-in duration-700">
        <div className="w-24 h-24 bg-indigo-600 rounded-[40px] flex items-center justify-center mx-auto mb-12 shadow-2xl shadow-indigo-500/30 group hover:rotate-6 transition duration-500">
           <span className="text-white font-black text-4xl">H</span>
        </div>
        
        <h1 className="text-5xl font-black text-white tracking-tighter mb-4">Core Hub</h1>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mb-12">Academic Persistence Registry v1.0</p>

        <form onSubmit={handleLogin} className="space-y-10 text-left">
          {/* Role Selection Cluster */}
          <div className="flex p-2 glass rounded-[28px] border-white/5 bg-white/5">
             {Object.values(Role).map((r) => (
               <button
                 key={r}
                 type="button"
                 onClick={() => setSelectedRole(r)}
                 className={`flex-1 py-4 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${selectedRole === r ? 'bg-indigo-600 text-white shadow-xl' : 'text-slate-500 hover:text-white'}`}
               >
                 {r}
               </button>
             ))}
          </div>

          {/* Input Cluster */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-600 uppercase tracking-[0.2em] ml-6">Institutional Credentials</label>
              <input 
                type="text" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-[32px] px-10 py-6 text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-bold placeholder:text-slate-800"
                placeholder={selectedRole === Role.STUDENT ? "e.g. ABHIJITH S" : "e.g. admin@hicet.ac.in"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 text-white font-black py-7 rounded-[32px] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all duration-300 uppercase tracking-[0.3em] text-xs shadow-indigo-500/20"
          >
            {isLoading ? 'Decrypting Access...' : 'Initiate Secure Access'}
          </button>
        </form>

        <div className="mt-16 pt-8 border-t border-white/5">
           <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest leading-relaxed">
             Authorized HiCET Access Points Only.<br/>
             All Persistence Data Is Encrypted.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
