/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Footer } from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Force dark mode
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-sky-500/30 selection:text-sky-200">
      <AnimatePresence mode="wait">
        {loading ? (
          <SplashScreen key="splash" onComplete={() => setLoading(false)} />
        ) : (
          <main key="main" className="relative">
            <AnimatedBackground />
            <Navbar />
            <Hero />
            <Experience />
            <Achievements />
            <Skills />
            <Education />
            <Footer />
            
            {/* Sticky Progress Indicator */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-4">
              {['home', 'experience', 'achievements', 'skills', 'education'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="group flex items-center justify-end gap-3"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-white/0 group-hover:text-sky-500 transition-all">
                    {id}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-sky-500 group-hover:scale-150 transition-all" />
                </a>
              ))}
            </div>
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}
