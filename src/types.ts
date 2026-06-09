export interface ProjectQuery {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  period: string;
  tags: string[];
  role: string;
  achievements: string[];
  links?: {
    github?: string;
    live?: string;
  };
}

export interface GuestbookMessage {
  id: string;
  name: string;
  content: string;
  createdAt: string;
  emoji: string;
  tag: 'Collaboration' | 'Encouragement' | 'Friendly' | 'Insight';
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  color: string;
  category: 'Frontend' | 'Backend' | 'Design & Devops';
  icon: string;
}
