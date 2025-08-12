export interface User {
  id: string;
  name: string;
  lastActivity: number;
  isTyping: boolean;
}

export interface MessageReaction {
  emoji: string;
  userId: string;
  userName: string;
  timestamp: number;
}

export interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: number;
  expiresAt?: number;
  reactions: MessageReaction[];
  mentions: string[];
}

export interface CounterAction {
  userId: string;
  userName: string;
  timestamp: number;
  action: 'increment' | 'decrement';
}

export interface CollaborativeState {
  users: Record<string, User>;
  messages: Message[];
  counter: number;
  lastCounterAction?: CounterAction;
}

export interface BroadcastMessage {
  type: string;
  data: any;
  senderId: string;
  timestamp: number;
}

export enum UserStatus {
  ONLINE = 'online',
  IDLE = 'idle',
  AWAY = 'away',
  OFFLINE = 'offline'
}
