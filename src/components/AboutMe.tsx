import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, Code, Users, Coffee, Rocket, HelpCircle } from 'lucide-react';

interface QAPair {
  q: string;
  a: string;
}

const INTERVIEWS: QAPair[] = [
  {
    q: "💡 어떠한 개발 철학을 바탕으로 일하시나요?",
    a: "단순히 돌아가는 코드를 넘어, 주해 없이도 누구든 쉽게 리뷰할 수 있는 가독성 높은 코드를 추구합니다. 소프트웨어 아키텍처는 지속성 개발에 맞춰 명확하고 낭비 없어야 한다고 확신합니다."
  },
  {
    q: "🎯 사용자 경험(UX) 측면에서 유달리 강조하는 주안점은 무엇인가요?",
    a: "인터랙션의 부드러움과 즉각적 즉응성입니다. 화면 전환, 로딩 스피너의 사소한 움직임, 입력 폼의 미세한 피드백 등 한 끗의 작은 차이가 제품 전체의 품위와 마감을 결정짓는다고 믿습니다."
  },
  {
    q: "🤝 협업을 할 때 어떤 포지션을 취하시나요?",
    a: "능동적이고 활짝 열린 커뮤니케이션을 선호합니다. 비즈니스 기획 의도와 디자인 제약을 충분히 조율한 이후 개발 공수를 잡아야 예측 가능하고 견고한 사이클이 형성된다고 생각합니다."
  },
  {
    q: "🔥 앞으로의 성장 목표는 어떻게 되나요?",
    a: "웹 표준과 최적화 고도화 단계에서 한 단계 나아가, 인공지능 엔지니어링 생태계를 제품 흐름 속에 녹여내어 실제 유저가 체감할 수 있는 '영리한 경험(Intelligent UX)'을 설계하는 종합 지향 제품 설계자가 되고 싶습니다."
  }
];

export default function AboutMe() {
  const [selectedInterviewIdx, setSelectedInterviewIdx] = useState<number>(0);

  const keyStrengths = [
    {
      icon: <Code className="w-4 h-4 text-white" />,
      title: "Clean & Robust Code",
      desc: "타입 안정성과 엄격한 컴포넌트 결합 구조를 준수하여, 유지보수가 용이하며 누수가 없는 프론트엔드-백엔드 제품 코드를 구축합니다."
    },
    {
      icon: <Lightbulb className="w-4 h-4 text-white" />,
      title: "Pixel-Perfect Visuals",
      desc: "Vite, CSS 및 모션 엔진을 입체적으로 활용하여 단순한 레이아웃을 넘어, 시선 보정까지 고려한 정돈된 시각 결과물을 보장합니다."
    },
    {
      icon: <Users className="w-4 h-4 text-white" />,
      title: "Agile Collaboration",
      desc: "피드백 수용에 막힘이 없으며, 설계 의도를 직관적으로 개발 언어로 소화하여 다자간 업무 소통의 간극을 획기적으로 메웁니다."
    }
  ];

  const currentHobbies = [
    { text: "☕ 산미 가득한 싱글 오리진 필터 커피 브루잉하기", category: "Focus" },
    { text: "🚲 주말 오전에 한강로 자전거 라이딩 질주하기", category: "Active" },
    { text: "📚 최신 웹 스탠다드 명세서 및 테크 아티클 탐독", category: "Learn" },
    { text: "🎙️ 인디 및 재즈 레코드 플레이어 청음하며 스케치", category: "Relax" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
      {/* Strengths Bento Cards */}
      <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
        <div className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#222]">
              <span className="p-1.5 bg-[#181818] border border-[#2D2D2D] rounded-sm text-stone-300">
                <Rocket className="w-3.5 h-3.5" />
              </span>
              <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-white">Core Competencies & Values</h2>
            </div>
            
            <p className="text-xs text-[#A0A0A0] mb-6 font-light leading-relaxed">
              김주빈 개발자가 협업과 제품 개발 속에서 절대 타협하지 않는 세 가지 핵심 가치입니다.
            </p>

            <div className="space-y-3">
              {keyStrengths.map((str, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex gap-4 p-3 rounded-xl hover:bg-[#181818] border border-transparent hover:border-[#2D2D2D] transition duration-300"
                >
                  <div className="mt-0.5 flex-shrink-0">
                    <div className="p-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-md">
                      {str.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#E8E8E8]">{str.title}</h3>
                    <p className="text-[11px] text-[#A0A0A0] mt-1 leading-relaxed font-light">{str.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Structured Interviews & Value alignment */}
      <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
        <div className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-[#222]">
              <span className="p-1.5 bg-[#181818] border border-[#2D2D2D] rounded-sm text-stone-300">
                <HelpCircle className="w-3.5 h-3.5" />
              </span>
              <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-white">Q&A Dialogue</h2>
            </div>

            <p className="text-[11px] text-[#A0A0A0] font-light leading-relaxed">
              해당 메뉴를 클릭해 김주빈 개발자의 지향점과 업무 방식을 열람할 수 있습니다.
            </p>

            {/* Selection Toggles (Editorial Styled) */}
            <div className="grid grid-cols-2 gap-2">
              {INTERVIEWS.map((item, idx) => {
                const keyword = ["개발 철학", "사용자 경험", "소통과 협업", "성장과 지향점"][idx];
                const isSelected = selectedInterviewIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedInterviewIdx(idx)}
                    className={`px-3 py-2 text-[10px] font-semibold rounded-none tracking-wider uppercase transition-all duration-300 text-left border ${
                      isSelected 
                        ? 'bg-white text-black border-white shadow-xs' 
                        : 'bg-[#181818] text-[#888] border-[#2A2A2A] hover:bg-[#202020] hover:text-white'
                    } cursor-pointer`}
                  >
                    <span className="block truncate">{keyword}</span>
                  </button>
                );
              })}
            </div>

            {/* Answer Display */}
            <div className="relative min-h-[140px] bg-[#161616] rounded-none p-4 border border-[#252525]/80 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedInterviewIdx}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15 }}
                  className="space-y-2.5"
                >
                  <div className="text-xs font-semibold text-white tracking-wide">
                    {INTERVIEWS[selectedInterviewIdx].q}
                  </div>
                  <div className="text-[11px] text-[#A0A0A0] leading-relaxed font-light">
                    {INTERVIEWS[selectedInterviewIdx].a}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Routine or Hobbies bottom bar */}
      <div className="col-span-1 lg:col-span-12">
        <div className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#555] inline-block" />
            <h2 className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#888]">Offline Routine & Habits</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentHobbies.map((item, idx) => (
              <div 
                key={idx} 
                className="p-3.5 bg-[#161616] border border-[#222] rounded-none flex items-center justify-between gap-3 hover:border-[#333] transition"
              >
                <span className="text-xs text-[#A0A0A0] tracking-tight font-light">{item.text}</span>
                <span className="text-[8px] font-bold uppercase tracking-widest text-[#777] bg-black/40 px-1.5 py-0.5 border border-[#2D2D2D] rounded-none flex-shrink-0">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
