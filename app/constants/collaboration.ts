export const USER_ACTIVITY_TIMEOUT = 30000;
export const USER_CLEANUP_INTERVAL = 5000;
export const HEARTBEAT_INTERVAL = 10000;
export const TYPING_TIMEOUT = 3000;
export const DEFAULT_CHANNEL_NAME = 'collaboration-dashboard';

export const USER_STATUS = {
  ONLINE_THRESHOLD: 30000,
  IDLE_THRESHOLD: 120000,
  AWAY_THRESHOLD: 300000,
} as const;

export const TIME_FORMATTING = {
  JUST_NOW_THRESHOLD: 30000,
  MINUTES_THRESHOLD: 3600000,
  HOURS_THRESHOLD: 86400000,
} as const;

export const USER_NAMES = [
  'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry',
  'Ivy', 'Jack', 'Kate', 'Liam', 'Maya', 'Noah', 'Olivia', 'Paul',
  'Quinn', 'Ruby', 'Sam', 'Tara', 'Uma', 'Victor', 'Wendy', 'Xander',
  'Yara', 'Zoe'
] as const;

export const AUTOCOMPLETE_MAX_SUGGESTIONS = 5 as const;
export const AUTOCOMPLETE_MIN_CHARS = 1 as const;

export const MESSAGE_TYPES = {
  USER_UPDATE: 'user-update',
  TYPING: 'typing',
  MESSAGE: 'message',
  DELETE_MESSAGE: 'delete-message',
  COUNTER: 'counter',
  STATE_REQUEST: 'state-request',
  STATE_RESPONSE: 'state-response',
  MESSAGE_REACTION: 'message-reaction',
} as const;

export const EMOJI_REACTIONS = [
  '👍', '❤️', '😂', '😮', '😢', '😡', '🎉', '🔥'
] as const;

export const MENTION_TRIGGER = '@' as const;
export const MENTION_REGEX = /@([a-zA-Z0-9_-]+)/g;
