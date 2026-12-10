export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'مبتدی' | 'متوسط' | 'پیشرفته';
  lessonsCount: number;
  duration: string;
  progress: number;
  coverUrl: string;
  instructor: string;
  rating: number;
  tags: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl: string;
  summary: string;
  challengePrompt: string;
  starterCode: string;
  solutionCode: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProfile {
  name: string;
  age: number;
  xp: number;
  streak: number;
  rank: string;
  avatar: string;
  activePlan: 'bronz' | 'silver' | 'gold';
}

export interface PricingPlan {
  id: 'bronz' | 'silver' | 'gold';
  name: string;
  priceMonthly: string;
  priceYearly: string;
  numericMonthly: number;
  numericYearly: number;
  popular?: boolean;
  features: string[];
  color: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
