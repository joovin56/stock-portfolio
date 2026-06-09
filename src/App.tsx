/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Terminal, Heart, CircleCheck } from 'lucide-react';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Guestbook from './components/Guestbook';

export default function App() {
  const guestbookRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: 'profile' | 'projects' | 'guestbook') => {
    if (section === 'guestbook' && guestbookRef.current) {
      guestbookRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'projects' && projectsRef.current) {
      projectsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#E8E8E8] selection:bg-stone-800 selection:text-white font-sans">
      {/* Main Container */}
      <main className="max-w-5xl mx-auto px-6 py-12 md:py-16 space-y-16">
        
        {/* Editorial Navigation Header */}
        <nav className="flex justify-between items-center border-b border-[#2A2A2A] pb-6">
          <div className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#888888]">
            Kim Jubin — Portfolio 2026
          </div>
          <div className="flex space-x-6 md:space-x-8">
            <button 
              onClick={() => handleNavigate('projects')} 
              className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#A0A0A0] hover:text-white transition cursor-pointer"
            >
              Works
            </button>
            <button 
              onClick={() => handleNavigate('guestbook')} 
              className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#A0A0A0] hover:text-white transition cursor-pointer"
            >
              Contact
            </button>
          </div>
        </nav>

        {/* Floating Notification Banner (Subtle Micro-Interaction in Dark Theme) */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto max-w-fit px-4 py-1.5 rounded-full bg-[#121212] border border-[#2A2A2A] shadow-xs flex items-center gap-2 text-xs text-[#A0A0A0]"
          id="status-banner"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-light tracking-wide">현재 적극적으로 새로운 도전 및 협업 제안을 받고 있습니다</span>
        </motion.div>

        {/* Hero Segment */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          id="section-hero"
        >
          <Hero onNavigate={handleNavigate} />
        </motion.section>

        {/* Bento Board: Core Competencies & Interview */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="space-y-4"
          id="section-aboutme"
        >
          <AboutMe />
        </motion.section>

        {/* Interactive Skills Progression Panels */}
        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          id="section-skills"
        >
          <Skills />
        </motion.section>

        {/* Advanced Portfolio Showcase */}
        <div ref={projectsRef}>
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            id="section-projects"
          >
            <Projects />
          </motion.section>
        </div>

        {/* Client-Side Social Interaction Feed & Guestbook */}
        <div ref={guestbookRef}>
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            id="section-guestbook"
          >
            <Guestbook />
          </motion.section>
        </div>

        {/* Humble and Polished Footer matching Editorial Theme */}
        <footer className="pt-8 border-t border-[#2A2A2A] pb-12 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="max-w-xs space-y-1">
            <p className="text-[11px] text-[#666666] leading-relaxed">
              김주빈 개발자 개인 자기소개 및 포트폴리오. 언제든 열린 교류와 협업 제안을 들을 준비가 되어 있습니다.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end space-y-1">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
              © 2026 Kim Jubin. All rights reserved.
            </div>
            <div className="text-[10px] text-[#444444] font-mono tracking-wider uppercase">
              v.02 // React · TS · Motion · Tailwind
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

