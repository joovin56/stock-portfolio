import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, Heart, Quote, RefreshCw, Sparkles, Smile } from 'lucide-react';
import { GuestbookMessage } from '../types';

const INITIAL_MESSAGES: GuestbookMessage[] = [
  {
    id: "pre-1",
    name: "김민혁 (테크 리드)",
    content: "Loop 프로젝트의 드래그 앤 드롭 정렬 감도를 코드 샌드박스로 직접 구동해 봤는데 마이크로 인터랙션 수준이 정말 감동적입니다. 피드백 수용이 열려있어서 또 같이 시너지를 내보고 싶네요!",
    createdAt: "2026-06-08T09:12:00Z",
    emoji: "🚀",
    tag: "Collaboration"
  },
  {
    id: "pre-2",
    name: "하은 디자이너",
    content: "스케치 수준의 초안만 공유해드렸는데도 세밀한 그리드와 배색, 기획 의도를 단숨에 소화해 주셔서 놀랐어요! 디자이너의 최고의 파트너 개발자이십니다.",
    createdAt: "2026-06-07T14:45:00Z",
    emoji: "🎨",
    tag: "Friendly"
  },
  {
    id: "pre-3",
    name: "정윤수 (인사팀)",
    content: "포트폴리오의 레이아웃 마감과 정돈된 타이포그래피에서 탁월한 집중력이 물씬 전해집니다. 이메일로 캐주얼 커피챗을 요청드렸으니 일정 편하실 때 확인 부탁드립니다 :)",
    createdAt: "2026-06-05T03:30:00Z",
    emoji: "☕",
    tag: "Insight"
  },
  {
    id: "pre-4",
    name: "장서우 (Full-Stack)",
    content: "코드 가독성에 타협 없는 개발자를 찾고 있었는데, 주빈 님 블로그 글들 읽으며 큰 영감을 얻었습니다. 앞으로도 멋진 기교 공유 부탁해요!",
    createdAt: "2026-06-04T11:02:00Z",
    emoji: "🍀",
    tag: "Encouragement"
  }
];

const EMOJIS = ["💬", "🍀", "☕", "🚀", "🎨", "🔥", "🤝", "⚡"];

export default function Guestbook() {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🍀');
  const [selectedTag, setSelectedTag] = useState<'Collaboration' | 'Encouragement' | 'Friendly' | 'Insight'>('Friendly');
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    // Load existing messages or populate initial mock ones
    const saved = localStorage.getItem('jubin_guestbook_messages');
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        setMessages(INITIAL_MESSAGES);
      }
    } else {
      setMessages(INITIAL_MESSAGES);
      localStorage.setItem('jubin_guestbook_messages', JSON.stringify(INITIAL_MESSAGES));
    }

    // Load custom likes if any
    const savedLikes = localStorage.getItem('jubin_guestbook_likes');
    if (savedLikes) {
      try {
        setLikeCounts(JSON.parse(savedLikes));
      } catch (e) {}
    }
  }, []);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const newMessage: GuestbookMessage = {
      id: `m-${Date.now()}`,
      name: name.trim().slice(0, 20),
      content: content.trim().slice(0, 200),
      createdAt: new Date().toISOString(),
      emoji: selectedEmoji,
      tag: selectedTag
    };

    const updated = [newMessage, ...messages];
    setMessages(updated);
    localStorage.setItem('jubin_guestbook_messages', JSON.stringify(updated));

    // Clear inputs and set defaults
    setName('');
    setContent('');
    setSelectedEmoji('🍀');
    setSelectedTag('Friendly');
  };

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentLikes = likeCounts[id] || 0;
    const updatedLikes = {
      ...likeCounts,
      [id]: currentLikes + 1
    };
    setLikeCounts(updatedLikes);
    localStorage.setItem('jubin_guestbook_likes', JSON.stringify(updatedLikes));
  };

  const handleReset = () => {
    if (window.confirm("방명록을 초기 샘플 데이터로 리셋하시겠습니까? (이전 작성이 모두 초기화됩니다)")) {
      setMessages(INITIAL_MESSAGES);
      localStorage.setItem('jubin_guestbook_messages', JSON.stringify(INITIAL_MESSAGES));
      setLikeCounts({});
      localStorage.removeItem('jubin_guestbook_likes');
    }
  };

  const getTagStyle = (tag: string) => {
    switch (tag) {
      case 'Collaboration': return 'text-[#E8A850] bg-black border-[#E8A850]/40';
      case 'Encouragement': return 'text-[#50E3C2] bg-black border-[#50E3C2]/40';
      case 'Insight': return 'text-[#B19FFB] bg-black border-[#B19FFB]/30';
      default: return 'text-[#6AA2FC] bg-black border-[#6AA2FC]/40';
    }
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return `${date.getMonth() + 1}월 ${date.getDate()}일`;
    } catch (e) {
      return "방금 전";
    }
  };

  return (
    <div className="bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 md:p-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#222]">
        <div>
          <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-white flex items-center gap-2">
            ✉ Guestbook & Live Feed
          </h2>
          <p className="text-xs text-[#A0A0A0] mt-1 font-light">
            김주빈 개발자에게 따스한 격려, 협업 제안 혹은 커피챗 러브콜을 남겨주세요.
          </p>
        </div>
        
        <button
          onClick={handleReset}
          className="text-[9px] uppercase tracking-wider font-semibold text-[#888] hover:text-white border border-[#2A2A2A] hover:border-[#3E3E3E] bg-[#161616] rounded-none px-3 py-1.5 transition flex items-center gap-1 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3 h-3 text-[#555]" />
          Reset Samples
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Guestbook Form Card */}
        <div className="lg:col-span-5 bg-[#161616] p-5 rounded-none border border-[#222]">
          <form onSubmit={handlePost} className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-white flex items-center gap-1.5 pb-2 border-b border-[#2A2A2A]">
              <Smile className="w-3.5 h-3.5 text-stone-400" /> New Entry
            </h3>

            {/* Tags Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider font-semibold text-[#888]">Channel Purpose</label>
              <div className="grid grid-cols-2 gap-1.5">
                {(['Friendly', 'Collaboration', 'Encouragement', 'Insight'] as const).map((tag) => (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-2.5 py-1.5 text-[10px] uppercase tracking-wider rounded-none border text-left font-semibold transition cursor-pointer ${
                      selectedTag === tag 
                        ? 'bg-white border-white text-black' 
                        : 'bg-black border-[#2A2A2A] text-[#888] hover:bg-[#1A1A1A] hover:text-white'
                    }`}
                  >
                    <span>
                      {tag === 'Friendly' && "☕ Friendly"}
                      {tag === 'Collaboration' && "🤝 Proposal"}
                      {tag === 'Encouragement' && "🍀 Support"}
                      {tag === 'Insight' && "💡 Tech Talk"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Name */}
            <div className="space-y-1.5">
              <label htmlFor="name-input" className="text-[10px] uppercase tracking-wider font-semibold text-[#888]">Author Node Name</label>
              <input
                id="name-input"
                type="text"
                placeholder="Name or Organization (e.g. Robin)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={20}
                required
                className="w-full text-xs px-3.5 py-2.5 rounded-none bg-black border border-[#2A2A2A] text-white placeholder-[#555] focus:outline-none focus:border-white transition font-light"
              />
            </div>

            {/* Emojis selection row */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-wider font-semibold text-[#888]">Mood Stamp</label>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar">
                {EMOJIS.map((emoji) => (
                  <button
                    type="button"
                    key={emoji}
                    onClick={() => setSelectedEmoji(emoji)}
                    className={`w-8 h-8 rounded-full border text-xs flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ${
                      selectedEmoji === emoji 
                        ? 'bg-[#252525] border-white scale-105' 
                        : 'bg-black border-[#222] hover:bg-[#1C1C1C]'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Input text content */}
            <div className="space-y-1.5">
              <label htmlFor="content-input" className="text-[10px] uppercase tracking-wider font-semibold text-[#888]">Message Stream</label>
              <textarea
                id="content-input"
                placeholder="Write your brief message here... (max 200 chars)"
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                maxLength={200}
                required
                className="w-full text-xs px-3.5 py-2.5 rounded-none bg-black border border-[#2A2A2A] text-white placeholder-[#555] focus:outline-none focus:border-white transition font-light resize-none leading-relaxed"
              />
            </div>

            {/* Submit btn */}
            <button
              type="submit"
              className="w-full py-2.5 bg-white text-black hover:bg-[#E8E8E8] text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Publish Message
            </button>
          </form>
        </div>

        {/* Guestbook Feed column */}
        <div className="lg:col-span-7 space-y-4 max-h-[460px] overflow-y-auto pr-2 scrollbar" id="guestbook-feed-container">
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const likes = likeCounts[message.id] || 0;
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#161616]/45 p-4 border border-[#222] rounded-none space-y-3 hover:bg-[#181818] hover:border-[#333] transition duration-300"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {/* Avatar initial rendering */}
                      <div className="w-8 h-8 bg-black border border-[#2A2A2A] flex items-center justify-center text-sm rounded-full">
                        {message.emoji}
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[#E8E8E8]">{message.name}</div>
                        <div className="text-[10px] text-[#555] font-mono">{formatTime(message.createdAt)}</div>
                      </div>
                    </div>

                    {/* Tag label */}
                    <span className={`text-[9px] font-semibold border rounded-none px-1.5 py-0.5 uppercase tracking-wide ${getTagStyle(message.tag)}`}>
                      {message.tag === 'Friendly' && "Friendly"}
                      {message.tag === 'Collaboration' && "Proposal"}
                      {message.tag === 'Encouragement' && "Support"}
                      {message.tag === 'Insight' && "Tech Talk"}
                    </span>
                  </div>

                  <p className="text-xs text-[#A0A0A0] leading-relaxed font-light whitespace-pre-wrap pl-1">
                    {message.content}
                  </p>

                  <div className="flex justify-end pt-1">
                    <button
                      onClick={(e) => handleLike(message.id, e)}
                      className="px-2 py-1 rounded-none hover:bg-black/40 border border-transparent text-[10px] font-mono text-[#555] hover:text-[#EE4B5E] transition flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                    >
                      <Heart className={`w-3 h-3 ${likes > 0 ? 'fill-[#EE4B5E] text-[#EE4B5E]' : 'text-[#444]'}`} />
                      Helpful {likes > 0 ? `(${likes})` : ''}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {messages.length === 0 && (
            <div className="py-20 text-center text-xs text-[#555] font-light border border-dashed border-[#2D2D2D] rounded-none">
              아직 남겨진 응원 메시지가 없습니다.<br />첫 번째 따뜻한 한 마디를 남겨 보세요!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
