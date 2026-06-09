import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Terminal, Layout, CheckCircle, Database, Palette, Settings } from 'lucide-react';
import { SkillItem } from '../types';

const SKILL_DATA: SkillItem[] = [
  // Frontend
  { name: "React / React Native", level: 95, color: "bg-white", category: 'Frontend', icon: 'Layout' },
  { name: "TypeScript", level: 90, color: "bg-neutral-200", category: 'Frontend', icon: 'Cpu' },
  { name: "Tailwind CSS", level: 95, color: "bg-white", category: 'Frontend', icon: 'Palette' },
  { name: "Next.js / Vite", level: 88, color: "bg-neutral-300", category: 'Frontend', icon: 'Terminal' },
  { name: "Framer Motion (motion)", level: 92, color: "bg-neutral-200", category: 'Frontend', icon: 'Layout' },

  // Backend
  { name: "Node.js (Express)", level: 85, color: "bg-white", category: 'Backend', icon: 'Terminal' },
  { name: "PostgreSQL / Prisma", level: 80, color: "bg-neutral-200", category: 'Backend', icon: 'Database' },
  { name: "Firestore / Firebase", level: 85, color: "bg-neutral-305", category: 'Backend', icon: 'Database' },
  { name: "RESTful API / GraphQL", level: 85, color: "bg-neutral-200", category: 'Backend', icon: 'Cpu' },

  // Design & DevOps
  { name: "Figma (UI/UX Design)", level: 85, color: "bg-white", category: 'Design & Devops', icon: 'Palette' },
  { name: "Docker", level: 70, color: "bg-neutral-300", category: 'Design & Devops', icon: 'Settings' },
  { name: "Git & GitHub Actions", level: 82, color: "bg-neutral-200", category: 'Design & Devops', icon: 'Settings' },
  { name: "Vercel / Cloud Run", level: 80, color: "bg-neutral-200", category: 'Design & Devops', icon: 'Settings' }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'Frontend' | 'Backend' | 'Design & Devops'>('Frontend');

  const filteredSkills = SKILL_DATA.filter(skill => skill.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-3.5 h-3.5 text-stone-300" />;
      case 'Terminal': return <Terminal className="w-3.5 h-3.5 text-stone-300" />;
      case 'Layout': return <Layout className="w-3.5 h-3.5 text-stone-300" />;
      case 'Database': return <Database className="w-3.5 h-3.5 text-stone-300" />;
      case 'Palette': return <Palette className="w-3.5 h-3.5 text-stone-300" />;
      default: return <Settings className="w-3.5 h-3.5 text-stone-300" />;
    }
  };

  const getCategoryDetails = () => {
    switch (activeCategory) {
      case 'Frontend':
        return "사용자가 실제로 조우하는 화면의 마이크로 모션, 웹 접근성과 렌더링 최적화를 정밀하게 기획하고 설계합니다.";
      case 'Backend':
        return "보안 위협과 대기 시간(Latency)을 최소화하기 위한 확장성 좋은 데이터 모델링 설계와 원활한 REST Endpoints 조율에 탁월합니다.";
      case 'Design & Devops':
        return "Figma를 통한 정교한 디자인 시스템 설계부터 CI/CD 배포 패키징 파이프라인 구축에 이르기까지 일관성 높은 워크플로우를 소화합니다.";
    }
  };

  return (
    <div className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#222]">
        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-white flex items-center gap-2">
            🛠 Tech Stack & Expertise
          </h2>
          <p className="text-xs text-[#A0A0A0] mt-1 font-light">
            실무 및 협업 과정에서 가용한 기술적 깊이와 영역별 숙련도 수준입니다.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex bg-[#0C0C0C] p-1 rounded-none border border-[#2A2A2A] self-start md:self-auto">
          {(['Frontend', 'Backend', 'Design & Devops'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-[10px] uppercase tracking-wider font-semibold cursor-pointer transition duration-300 relative ${
                activeCategory === cat ? 'text-black' : 'text-[#888] hover:text-white'
              }`}
            >
              <span className="relative z-10">{cat}</span>
              {activeCategory === cat && (
                <motion.div 
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-white shadow-xs border border-white"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left explanation card */}
        <div className="lg:col-span-4 p-5 bg-[#161616] border border-[#222] rounded-none space-y-4">
          <span className="inline-block text-[8px] font-bold uppercase tracking-[0.15em] text-[#A0A0A0] bg-black/40 border border-[#2A2A2A] px-2 py-0.5">
            {activeCategory} Insight
          </span>
          <p className="text-xs text-[#A0A0A0] leading-relaxed font-light">
            {getCategoryDetails()}
          </p>
          <div className="pt-3 border-t border-[#222] space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] text-stone-300 font-light">
              <CheckCircle className="w-3.5 h-3.5 text-stone-500" /> Web Accessibility 수립
            </div>
            <div className="flex items-center gap-2 text-[11px] text-stone-300 font-light">
              <CheckCircle className="w-3.5 h-3.5 text-stone-500" /> Lighthouse 최적화율 95점+ 지향
            </div>
          </div>
        </div>

        {/* Right Skills visual progression */}
        <div className="lg:col-span-8 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {filteredSkills.map((skill, idx) => (
                <div key={skill.name} className="p-3.5 bg-[#181818]/60 hover:bg-[#1E1E1E] border border-[#222] hover:border-[#333] rounded-xl transition duration-305">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-[#121212] rounded-md border border-[#2A2A2A] shadow-2xs">
                        {getIcon(skill.icon)}
                      </div>
                      <span className="text-xs font-semibold text-[#E8E8E8]">{skill.name}</span>
                    </div>
                    <span className="font-mono text-[10px] font-medium text-[#666]">{skill.level}%</span>
                  </div>

                  {/* Progress bar with elegant style */}
                  <div className="w-full bg-[#252525] rounded-none h-1 overflow-hidden">
                    <motion.div 
                      className={`h-full ${skill.color} rounded-none`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.5, delay: idx * 0.04, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
