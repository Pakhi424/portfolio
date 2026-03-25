import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="text-3xl font-bold text-sky-500 tracking-tighter mb-6">
              PM<span className="text-white/20">.</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              {resumeData.basics.summary}
            </p>
            <div className="flex items-center gap-4">
              {resumeData.basics.profiles.map((profile, i) => (
                <a 
                  key={i}
                  href={profile.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-sky-500 hover:border-sky-500/50 transition-all"
                >
                  {profile.network === 'LinkedIn' ? <Linkedin size={18} /> : <Github size={18} />}
                </a>
              ))}
              <a 
                href={`mailto:${resumeData.basics.email}`}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-sky-500 hover:border-sky-500/50 transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-sky-500 mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-sky-500" />
                {resumeData.basics.email}
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-sky-500" />
                {resumeData.basics.location}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-sky-500 mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#home" className="hover:text-sky-500 transition-colors">Home</a></li>
              <li><a href="#experience" className="hover:text-sky-500 transition-colors">Experience</a></li>
              <li><a href="#achievements" className="hover:text-sky-500 transition-colors">Achievements</a></li>
              <li><a href="#skills" className="hover:text-sky-500 transition-colors">Skills</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/20">
          <div>© 2026 Pakhi Mishra. All Rights Reserved.</div>
          <div>Designed with Precision & Scalability</div>
        </div>
      </div>
    </footer>
  );
};
