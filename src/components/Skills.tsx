import React from 'react';
import { motion } from 'motion/react';
import { Code2, Database, Wrench, Layers } from 'lucide-react';
import resumeData from '../data/resume.json';

const iconMap: Record<string, any> = {
  'Backend': Code2,
  'Databases': Database,
  'Tools & Concepts': Wrench,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Technical <span className="text-sky-500">Arsenal</span></h2>
            <p className="text-white/40 max-w-md">Specialized in building robust backend architectures and data-driven solutions.</p>
          </div>
          <div className="flex gap-4">
            <div className="glass px-6 py-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-sky-500">10+</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40">Core Technologies</div>
            </div>
            <div className="glass px-6 py-4 rounded-2xl text-center">
              <div className="text-2xl font-bold text-sky-500">70+</div>
              <div className="text-[10px] uppercase tracking-widest text-white/40">DSA Problems</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resumeData.skills.map((skillGroup, i) => {
            const Icon = iconMap[skillGroup.name] || Layers;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl group hover:border-sky-500/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-500 mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-6">{skillGroup.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.keywords.map((skill, j) => (
                    <span 
                      key={j}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/60 hover:text-sky-400 hover:border-sky-500/30 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
