import { User, UserStatus, Message, MessageReaction } from '../types/collaboration';
import { USER_STATUS, USER_NAMES, TIME_FORMATTING, MENTION_REGEX, AUTOCOMPLETE_MAX_SUGGESTIONS, AUTOCOMPLETE_MIN_CHARS } from '../constants/collaboration';

export function formatLastActivity(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  
  if (diff < TIME_FORMATTING.JUST_NOW_THRESHOLD) return 'Just now';
  if (diff < TIME_FORMATTING.MINUTES_THRESHOLD) {
    const minutes = Math.floor(diff / 60000);
    return minutes === 0 ? '1m ago' : `${minutes}m ago`;
  }
  if (diff < TIME_FORMATTING.HOURS_THRESHOLD) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export function getUserStatus(user: User): UserStatus {
  const timeSinceActivity = Date.now() - user.lastActivity;
  if (timeSinceActivity < USER_STATUS.ONLINE_THRESHOLD) return UserStatus.ONLINE;
  if (timeSinceActivity < USER_STATUS.IDLE_THRESHOLD) return UserStatus.IDLE;
  if (timeSinceActivity < USER_STATUS.AWAY_THRESHOLD) return UserStatus.AWAY;
  return UserStatus.OFFLINE;
}

export function generateRandomUserName(): string {
  return USER_NAMES[Math.floor(Math.random() * USER_NAMES.length)];
}

export function generateUserId(): string {
  return `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function isMessageExpired(message: { expiresAt?: number }): boolean {
  return message.expiresAt ? message.expiresAt <= Date.now() : false;
}

export function filterActiveMessages<T extends { expiresAt?: number }>(messages: T[]): T[] {
  return messages.filter(msg => !isMessageExpired(msg));
}

export function calculateExpirationTime(expirationMinutes: number): number {
  return Date.now() + (expirationMinutes * 60 * 1000);
}

export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
}

export function formatTimestampFull(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString();
}

export function getTimeUntilExpiry(expiresAt: number): string {
  const now = Date.now();
  const timeLeft = expiresAt - now;
  
  if (timeLeft <= 0) return 'Expired';
  
  const minutes = Math.floor(timeLeft / 60000);
  const seconds = Math.floor((timeLeft % 60000) / 1000);
  
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}

export function toggleReaction(message: Message, emoji: string, userId: string, userName: string): MessageReaction[] {
  const existingReaction = message.reactions.find(r => r.emoji === emoji && r.userId === userId);
  
  if (existingReaction) {
    return message.reactions.filter(r => !(r.emoji === emoji && r.userId === userId));
  } else {
    return [...message.reactions, {
      emoji,
      userId,
      userName,
      timestamp: Date.now()
    }];
  }
}

export function getReactionCounts(reactions: MessageReaction[]): Record<string, { count: number; users: string[] }> {
  return reactions.reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = { count: 0, users: [] };
    }
    acc[reaction.emoji].count++;
    acc[reaction.emoji].users.push(reaction.userName);
    return acc;
  }, {} as Record<string, { count: number; users: string[] }>);
}

export function hasUserReacted(reactions: MessageReaction[], emoji: string, userId: string): boolean {
  return reactions.some(r => r.emoji === emoji && r.userId === userId);
}

export function extractMentions(content: string): string[] {
  const matches = content.match(MENTION_REGEX);
  return matches ? matches.map(match => match.substring(1)) : [];
}

export function getSuggestions(query: string, availableUsers: User[], currentUserId: string): User[] {
  if (query.length < AUTOCOMPLETE_MIN_CHARS) return [];
  
  const filteredUsers = availableUsers
    .filter(user => user.id !== currentUserId)
    .filter(user => user.name.toLowerCase().startsWith(query.toLowerCase()))
    .slice(0, AUTOCOMPLETE_MAX_SUGGESTIONS);
    
  return filteredUsers;
}

export function replaceMentionsWithHighlight(content: string, availableUsers: User[]): string {
  return content.replace(MENTION_REGEX, (match, username) => {
    const user = availableUsers.find(u => u.name.toLowerCase() === username.toLowerCase());
    if (user) {
      return `<span class="bg-blue-100 text-blue-800 px-1 rounded font-medium">@${user.name}</span>`;
    }
    return match;
  });
}
