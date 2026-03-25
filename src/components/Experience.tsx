import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Calendar, MapPin, ChevronDown, CheckCircle2 } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Experience: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Professional <span className="text-sky-500">Timeline</span></h2>
            <p className="text-white/40 max-w-md">Building scalable systems and solving complex backend challenges.</p>
          </div>
          <div className="glass px-4 py-2 rounded-full text-xs font-mono text-sky-400">
            TOTAL_EXP: {resumeData.experience[0].endDate === 'Present' ? '2+ Years' : ''}
          </div>
        </div>

        <div className="space-y-6">
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass rounded-3xl overflow-hidden transition-all duration-500 ${expandedIndex === i ? 'ring-1 ring-sky-500/50' : 'hover:bg-white/5'}`}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                className="w-full text-left p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500 shrink-0">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.position}</h3>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-white/40">
                      <span className="flex items-center gap-1"><Briefcase size={14} /> {exp.company}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {exp.startDate} - {exp.endDate}</span>
                      <span className="flex items-center gap-1"><MapPin size={14} /> {exp.location}</span>
                    </div>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: expandedIndex === i ? 180 : 0 }}
                  className="text-white/20"
                >
                  <ChevronDown size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {expandedIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-3 gap-12">
                      <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-sky-500">Key Responsibilities</h4>
                        <ul className="space-y-4">
                          {exp.highlights.map((bullet, j) => (
                            <li key={j} className="flex items-start gap-3 text-white/70 leading-relaxed">
                              <CheckCircle2 size={18} className="text-sky-500 shrink-0 mt-1" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="glass bg-sky-500/5 rounded-2xl p-6 h-fit">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-sky-500 mb-4">Impact Highlights</h4>
                        <div className="space-y-4">
                          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-sm text-white/80 italic">"Significantly improving the issue resolution cycle through structured documentation."</p>
                          </div>
                          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                            <p className="text-sm text-white/80 italic">"Enhancing system reliability by analyzing backend logs and request payloads."</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
