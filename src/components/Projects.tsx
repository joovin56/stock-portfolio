import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Layers, Eye, Code2, CheckCircle2, X } from 'lucide-react';
import { ProjectQuery } from '../types';

const PROJECTS: ProjectQuery[] = [
  {
    id: "atelier",
    title: "Atelier (아틀리에)",
    category: "AI & Design Platform",
    description: "인공지능 모델을 융합하여 기획 의도에 알맞은 배색 조합과 인터랙션 피드백 리포트를 추천해 주는 영감 아카이브 플랫폼입니다.",
    longDescription: "디자이너와 프론트엔드 개발자의 시각 자재 격차를 줄이기 위해 고안되었습니다. 사용자가 가안 이미지를 기재하거나 텍스트 기획서를 작성하면, @google/genai SDK를 기반으로 색채학 이론에 최적화된 컬러 팔레트 배색 비율, 접근성 대비 통계치(WCAG Level), 그리고 컴포넌트 단위 마이크로 모션 추천 가이드를 자동으로 산출하는 정교한 리포트 엔진입니다.",
    period: "2025.10 - 2026.02 (4개월)",
    role: "Full-Stack Developer & UI Designer (1인 기획/개발)",
    tags: ["React", "TypeScript", "Vite", "@google/genai", "Express", "Tailwind CSS"],
    achievements: [
      "Gemini API 프롬프트 엔지니어링 튜닝을 통해 레이아웃 구조 분석 정확도 약 34% 증가",
      "Vite 및 모듈 단위 쪼개기를 통한 초기 런타임 자바스크립트 리소스 최적화 (FCP 0.8초 달성)",
      "다크 모드 배색 시 마크업 대비도를 동적으로 계산하는 클라이언트 알고리즘 특화 설계"
    ]
  },
  {
    id: "loop",
    title: "Loop (루프)",
    category: "Real-Time Kanban & Collaborative Board",
    description: "실시간 마크다운 노트와 가상 포스트잇 칸반 보드를 유려하게 하나의 지엽으로 융합한 경량 스페이스 협업 도구입니다.",
    longDescription: "팀원들이 즉각적으로 의견을 도출하고 분배할 수 있는 '무설정 익명 칸반 보드'입니다. 복잡한 가입 체계를 덜어내고 3초 만에 생성되는 독정 주소를 통해 마크다운 카드 기안, 드래그 앤 드롭을 통한 업무 분배, 실시간 투표 인터랙션을 다채로운 리듬감의 마이크로 애니메이션과 결합하여 구현했습니다.",
    period: "2025.04 - 2025.08 (5개월)",
    role: "Lead Front-End Developer (3인 개발)",
    tags: ["React", "TypeScript", "Framer Motion", "Firestore", "Tailwind CSS"],
    achievements: [
      "Framer motion layout 컴포넌트를 이용해 완벽하게 정돈된 드래그 앤 드롭 정렬감 구현",
      "Firestore 실시간 스냅샷 리스너 바인딩을 통해 데이터 패치 오버헤드를 약 40% 감축",
      "동시다발 수정 시 낙관적 업데이트(Optimistic UI) 기법 설계로 지연 대기 없는 입력 감도 실현"
    ]
  },
  {
    id: "modu",
    title: "Modu (모두)",
    category: "Interactive Health Tracker",
    description: "차트 모델링과 미세 햅틱 피드백을 활용하여 유저의 호흡 조절 및 웰니스 균형을 관리하는 라이프스타일 서비스입니다.",
    longDescription: "현대인의 스트레스를 다듬기 위한 정성 일기 및 호흡 가이드 연계 플랫폼입니다. 캔버스 호흡 루프(Breathing Loop) 기능은 모바일 브라우저에서도 높은 프레임률(60fps)을 보장하며, 심층 통계 차트를 통해 매주 회고한 수면 수치와 기분 굴절 변화를 명료한 기하학 차트로 입체화하여 제공하도록 개발되었습니다.",
    period: "2024.11 - 2025.02 (3개월)",
    role: "UI & Lead Frontend Designer (2인 개발)",
    tags: ["React SPA", "Recharts", "Framer Motion", "Tailwind CSS", "Context API"],
    achievements: [
      "Recharts 라이브러리 상의 커스텀 툴팁과 반응형 뷰포트 레이아웃 최적화 이식",
      "모바일 스вай프 제스처 핸들링 훅을 네이티브급으로 개선하여 모바일 친화 점수 상승",
      "로컬 스토리지 기반의 오프라인 모드 캐싱 수립으로 지하철 등 네트워크 단절 현상 보강"
    ]
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectQuery | null>(null);

  return (
    <div className="space-y-6 w-full">
      <div className="flex items-center justify-between pb-3 border-b border-[#222]">
        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-white flex items-center gap-2">
            💻 Core Projects
          </h2>
          <p className="text-xs text-[#A0A0A0] mt-1 font-light">
            김주빈 개발자의 역량과 세심한 마무리를 고스란히 담아낸 대표 프로젝트입니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PROJECTS.map((proj) => (
          <motion.div
            key={proj.id}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 flex flex-col justify-between cursor-pointer group shadow-sm hover:border-[#3C3C3C] transition-all duration-300"
            onClick={() => setSelectedProject(proj)}
            id={`project-card-${proj.id}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[8px] font-bold uppercase tracking-[0.15em] text-[#A0A0A0] bg-black/40 border border-[#2D2D2D] px-2 py-0.5">
                  {proj.category}
                </span>
                <span className="text-[10px] text-[#666] flex items-center gap-1 font-mono uppercase">
                  <Calendar className="w-3 h-3 text-[#444]" />
                  {proj.period.split(' ')[0]}
                </span>
              </div>

              <h3 className="text-sm font-semibold text-[#E8E8E8] group-hover:text-white transition duration-200 mb-2.5">
                {proj.title}
              </h3>
              
              <p className="text-xs text-[#888888] leading-relaxed font-light mb-4 line-clamp-3">
                {proj.description}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#222]">
              <div className="flex flex-wrap gap-1.5">
                {proj.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-[9px] bg-black text-[#A0A0A0] px-2 py-0.5 border border-[#2D2D2D] font-mono rounded-none">
                    {tag}
                  </span>
                ))}
                {proj.tags.length > 3 && (
                  <span className="text-[9px] text-[#555] font-mono pl-1">
                    +{proj.tags.length - 3}
                  </span>
                )}
              </div>
              
              <span className="text-[10px] font-semibold text-[#A0A0A0] group-hover:text-white flex items-center gap-1 mt-2 uppercase tracking-wider">
                VIEW DETAIL 
                <Eye className="w-3.5 h-3.5 text-[#555] group-hover:text-white group-hover:translate-x-0.5 transition duration-300" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto" id="project-detail-overlay">
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.25 }}
              className="bg-[#121212] border border-[#2D2D2D] rounded-lg p-6 md:p-8 max-w-2xl w-full shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-none text-[#888] hover:text-white hover:bg-white/10 transition duration-200 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Core Headers */}
              <div className="border-b border-[#222] pb-4">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#888] bg-black/40 border border-[#2D2D2D] px-2.5 py-1">
                  {selectedProject.category}
                </span>
                
                <h3 className="text-xl md:text-2xl font-serif italic font-medium text-white mt-4">
                  {selectedProject.title}
                </h3>
                
                <p className="text-[10px] text-[#A0A0A0] font-mono mt-2 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 uppercase">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#555]" /> {selectedProject.period}</span>
                  <span className="hidden sm:inline text-[#2D2D2D]">•</span>
                  <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-[#555]" /> {selectedProject.role}</span>
                </p>
              </div>

              {/* Extended Rich Description */}
              <div className="space-y-4">
                <div className="bg-[#161616] p-4 border border-[#222] rounded-none">
                  <h4 className="text-[9px] font-bold text-[#A0A0A0] uppercase tracking-[0.15em] mb-2">Project Concept</h4>
                  <p className="text-xs text-[#888] leading-relaxed font-light">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Achievements List */}
                <div className="space-y-2">
                  <h4 className="text-[9px] font-bold text-[#A0A0A0] uppercase tracking-[0.15em] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#555]" /> 핵심 기여 및 문제 해결사
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex gap-3 items-start text-xs text-[#888] leading-relaxed font-light">
                        <CheckCircle2 className="w-4 h-4 text-white mt-0.5 flex-shrink-0" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags block */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-[9px] font-bold text-[#A0A0A0] uppercase tracking-[0.15em] flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-[#555]" /> 사용 기술 명세
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-mono bg-black text-[#A0A0A0] px-2.5 py-1 border border-[#2D2D2D] shadow-2xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom footer button */}
              <div className="pt-4 border-t border-[#222] flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 bg-white text-black hover:bg-[#E8E8E8] text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
