import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Calendar } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-16 text-center">Academic <span className="text-sky-500">Foundation</span></h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-8 text-sky-500/5 group-hover:text-sky-500/10 transition-colors">
                <GraduationCap size={100} />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{edu.institution}</h3>
                    <div className="flex items-center gap-2 text-sm text-white/40">
                      <Calendar size={14} />
                      {edu.startDate} - {edu.endDate}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <p className="text-lg font-medium text-white/90">{edu.studyType}</p>
                  <p className="text-sky-500 font-mono text-sm">{edu.area}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
