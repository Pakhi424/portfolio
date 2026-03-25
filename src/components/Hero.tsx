import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center pt-20 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono mb-6">
            <Terminal size={14} />
            <span>SYSTEM_READY: BACKEND_ENGINEER</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 leading-[0.9]">
            {resumeData.basics.name.split(' ')[0]}<br />
            <span className="text-sky-500 text-glow">{resumeData.basics.name.split(' ')[1]}</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mb-10 font-light leading-relaxed">
            {resumeData.basics.summary}
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-sky-500 text-white font-semibold rounded-full flex items-center gap-2 group transition-shadow hover:shadow-[0_0_30px_rgba(14,165,233,0.4)]"
            >
              View Experience
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            
            <motion.button
              onClick={() => window.print()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 glass text-white font-semibold rounded-full flex items-center gap-2 hover:bg-white/5 transition-colors"
            >
              <Download size={20} />
              Download Resume
            </motion.button>
          </div>
        </motion.div>

        {/* Top 3 Impact Strip */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-10"
        >
          {resumeData.achievements.slice(0, 3).map((achievement, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest text-sky-500 font-bold">Impact_{i + 1}</span>
              <span className="text-lg font-medium text-white/90">{achievement.title}</span>
              <span className="text-sm text-white/40">{achievement.context}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
