
import React, { useState } from 'react';
import { MOCK_COURSES } from '../constants';

const LMSPortal: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="pt-28 pb-12 px-8 min-h-screen bg-[#050505]">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-5xl font-black text-white mb-10 tracking-tight">Academic Resource Center</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {MOCK_COURSES.map((course) => (
            <div key={course.id} className="glass rounded-[32px] overflow-hidden group hover:border-indigo-500/50 transition-all duration-500 flex flex-col">
              <div 
                className="aspect-video bg-slate-800 relative cursor-pointer overflow-hidden"
                onClick={() => setActiveVideo(course.videoUrl)}
              >
                <img src={`https://img.youtube.com/vi/${course.videoUrl}/maxresdefault.jpg`} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt={course.title} />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl">
                    <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0L10 11.293l3.908-3.745c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615l-4.695 4.502c-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.787-0.335L4.516 9.163c-0.408-0.418-0.436-1.17 0-1.615z"></path></svg>
                  </div>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">{course.instructor}</p>
                <h3 className="text-2xl font-black text-white mb-6 leading-tight">{course.title}</h3>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                    <span>Course Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500" style={{ width: `${course.progress}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
           <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setActiveVideo(null)}></div>
           <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <iframe 
                width="100%" 
                height="100%" 
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`} 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
           </div>
           <button onClick={() => setActiveVideo(null)} className="absolute top-8 right-8 text-white hover:text-indigo-400 transition">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
           </button>
        </div>
      )}
    </div>
  );
};

export default LMSPortal;
