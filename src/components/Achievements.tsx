import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Zap, Target } from 'lucide-react';
import resumeData from '../data/resume.json';

const iconMap: Record<string, any> = {
  metric: Star,
  project: Zap,
  leadership: Trophy,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-32 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">Key <span className="text-sky-500">Achievements</span></h2>
          <p className="text-white/40 max-w-md mx-auto">Measurable impact and technical milestones achieved through dedicated engineering.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resumeData.achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.type] || Target;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative glass p-8 rounded-3xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 text-sky-500/10 group-hover:text-sky-500/20 transition-colors">
                  <Icon size={120} />
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center text-sky-500 mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={28} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">{achievement.title}</h3>
                  <p className="text-white/60 leading-relaxed">{achievement.context}</p>
                  
                  <div className="mt-8 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-sky-500">
                    <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                    Verified_Achievement
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            );
          })}
        </div>

        {/* Extra Section for remaining resume lines */}
        <div className="mt-20 glass p-10 rounded-3xl border-dashed border-white/10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Star size={20} className="text-sky-500" />
            Additional Context
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resumeData.extra.map((line, i) => (
              <div key={i} className="flex items-start gap-3 text-white/50 text-sm italic">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-500/30 mt-1.5 shrink-0" />
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
