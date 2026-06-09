import { motion } from 'motion/react';
import { Mail, MapPin, Github, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

export default function Hero({ onNavigate }: { onNavigate: (section: 'profile' | 'projects' | 'guestbook') => void }) {
  return (
    <div className="w-full bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 md:p-10 relative overflow-hidden shadow-sm">
      {/* Editorial Decorative Subtle Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#181818] rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 opacity-40" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#141414] rounded-full blur-3xl -z-10 -translate-x-1/4 translate-y-1/3 opacity-30" />

      <div className="flex flex-col md:flex-row gap-10 items-start md:items-center">
        {/* Profile Avatar Frame with Editorial Look */}
        <motion.div 
          className="relative group cursor-pointer"
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
          id="profile-avatar-container"
        >
          {/* Precise thin border outline wrapper instead of glowing borders */}
          <div className="absolute -inset-1 border border-[#3A3A3A] rounded-full opacity-60 group-hover:opacity-100 transition duration-500" />
          
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-[#2A2A2A] bg-[#161616] flex items-center justify-center">
            {/* Dark elegant SVG avatar */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-stone-300">
              <defs>
                <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1A1A1A" />
                  <stop offset="100%" stopColor="#0E0E0E" />
                </linearGradient>
                <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#999999" />
                  <stop offset="100%" stopColor="#555555" />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#avatarGrad)" />
              {/* Abstract editorial layout circles inside avatar */}
              <circle cx="50" cy="50" r="32" fill="#141414" stroke="#2A2A2A" strokeWidth="1" />
              <path d="M20 75 Q35 58 50 75 T80 75" fill="none" stroke="#2D2D2D" strokeWidth="1.5" />
              {/* Minimalist face details */}
              <circle cx="50" cy="42" r="13" fill="url(#accentGrad)" />
              <path d="M28 82 C30 68 70 68 72 82" fill="url(#accentGrad)" />
              <circle cx="47" cy="40" r="1" fill="#E8E8E8" />
              <circle cx="53" cy="40" r="1" fill="#E8E8E8" />
              <path d="M48 48 Q50 49.5 52 48" fill="none" stroke="#E8E8E8" strokeWidth="0.8" strokeLinecap="round" />
            </svg>
            
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <span className="text-[9px] font-medium tracking-[0.2em] text-[#E8E8E8] bg-black/80 px-2 py-1 rounded-sm flex items-center gap-1 border border-[#333333]">
                <Sparkles className="w-2.5 h-2.5" /> JUBIN
              </span>
            </div>
          </div>
        </motion.div>

        {/* Introduction Text Block */}
        <div className="flex-1 space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#A0A0A0] bg-[#181818] rounded-none border border-[#2A2A2A]">
                Full-Stack Dev
              </span>
              <span className="px-3 py-1 text-[9px] font-semibold tracking-[0.2em] uppercase text-[#A0A0A0] bg-[#181818] rounded-none border border-[#2A2A2A]">
                Product Designer
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white leading-tight">
              안녕하세요, <br className="md:hidden"/>
              <span className="font-serif italic font-medium text-white pr-1">김주빈</span>입니다.
            </h1>
            
            <p className="text-sm md:text-base text-[#A0A0A0] leading-relaxed max-w-2xl font-light">
              생각을 코드로 실현하고, 직관적인 인터랙션으로 소통합니다. <br className="hidden md:inline"/>
              시각적 짜임새와 사용자 중심의 마이크로 애니메이션에 각별한 애정을 품고 있으며, <br className="hidden md:inline"/>
              복잡성을 걷어낸 <span className="text-white italic font-serif">견고하고 단순한 제품 설계</span>를 지향합니다.
            </p>
          </div>

          <div className="w-full h-px bg-[#2A2A2A] my-4" />

          {/* Quick Details & Links Row */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#888888]">
            <span className="flex items-center gap-1.5 uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#555555]" />
              Seoul, Republic of Korea
            </span>
            <span className="flex items-center gap-1.5 tracking-wide">
              <Mail className="w-3.5 h-3.5 text-[#555555]" />
              joovin56@gmail.com
            </span>
          </div>

          {/* Interactive Calls to Action */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.a 
              href="mailto:joovin56@gmail.com"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="px-5 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-[0.15em] transition inline-flex items-center gap-2 hover:bg-[#E8E8E8]"
              id="cta-email"
            >
              <Mail className="w-3.5 h-3.5" />
              Contact Me
            </motion.a>
            
            <motion.a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="px-5 py-2.5 bg-[#181818] text-[#E8E8E8] border border-[#2A2A2A] hover:bg-[#222222] text-xs font-semibold uppercase tracking-[0.15em] transition inline-flex items-center gap-2"
              id="cta-github"
            >
              <Github className="w-3.5 h-3.5" />
              Github
            </motion.a>

            <motion.button 
              onClick={() => onNavigate('guestbook')}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              className="px-5 py-2.5 bg-[#181818] text-[#E8E8E8] border border-[#2A2A2A] hover:bg-[#222222] text-xs font-semibold uppercase tracking-[0.15em] transition inline-flex items-center gap-2 cursor-pointer"
              id="cta-guestbook-link"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#888888]" />
              Guestbook
              <ArrowRight className="w-3 h-3 text-[#888888]" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
