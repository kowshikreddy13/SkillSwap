
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  MARKETPLACE = 'MARKETPLACE',
  SWAP = 'SWAP',
  CHAT = 'CHAT',
  LEARNING_HUB = 'LEARNING_HUB',
  PROFILE = 'PROFILE',
  COMMUNITY = 'COMMUNITY'
}

export interface Skill {
  id: string;
  name: string;
  category: 'Coding' | 'Design' | 'Music' | 'Language' | 'Marketing' | 'Academic';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  skillsOffered: Skill[];
  skillsWanted: Skill[];
  rating: number;
  swapsCompleted: number;
  points: number;
  level: number;
  badges: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface SwapRequest {
  id: string;
  initiator: User;
  target: User;
  status: 'pending' | 'active' | 'completed' | 'declined';
  skillOffered: Skill;
  skillWanted: Skill;
}
