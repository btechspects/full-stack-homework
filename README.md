# Cross-Tab Collaboration Dashboard

A real-time collaboration dashboard built with React and native BroadcastChannel API that demonstrates advanced cross-tab synchronization of user presence, chat messages, emoji reactions, @mentions, and a shared counter.

## 🚀 Features

### Core Features
- **Advanced User Presence System**: 4-state user tracking (Online/Idle/Away/Offline)
  - Smart status progression with color-coded badges
  - Join/leave notifications with 10-minute cleanup timeout
  - Last activity timestamps with intelligent formatting
  - Real-time typing indicators with animated dots
- **Shared Counter**: Synchronized increment/decrement operations
  - Shows last action user and timestamp
  - Real-time updates across all tabs with conflict resolution
- **Real-time Chat**: Professional messaging system
  - Message sending/receiving with cross-tab sync
  - Message expiration with precise timeout-based cleanup
  - Message deletion by sender with instant sync
  - Proper error handling and state rehydration

### 🎨 Creative Bonus Features
- **Emoji Reactions**: Quick reactions to messages (👍❤️😂😮😢😡🎉🔥)
  - Real-time reaction sync across tabs
  - Toggle reactions on/off with visual feedback
  - Reaction counts and user tooltips
  - Responsive reaction picker with smart positioning
- **@Mentions with Autocomplete**: Smart user tagging system
  - Real-time autocomplete with keyboard navigation (↑/↓/Enter/Tab/Escape)
  - Visual mention highlighting in messages
  - Cross-tab mention tracking and notifications
  - Professional autocomplete UI with avatars

### 🔧 Technical Excellence
- **Modular Architecture**: Clean separation of concerns
  - Centralized types, constants, and utilities
  - Reusable UI components (Avatar, MessageBox, ReactionButton, etc.)
  - Custom hooks for specific functionality
- **Performance Optimized**: Efficient state management
  - Timeout-based message expiration (no polling)
  - Smart cleanup intervals and memory management
  - Optimized re-renders with proper React patterns
- **Type-Safe**: Comprehensive TypeScript implementation
  - Strict interfaces and enums
  - Full type coverage across components and hooks
  - Runtime type safety with proper validation

## 📋 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd full-stack-homework
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open multiple tabs:**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - Open the same URL in 2-3 additional browser tabs
   - Watch real-time synchronization in action!

### Testing Cross-Tab Features

1. **User Presence**: Users appear instantly when opening new tabs
2. **Status Progression**: Watch status badges change from green → yellow → orange → gray
3. **Shared Counter**: Click increment/decrement in any tab, see updates everywhere
4. **Real-time Chat**: Send messages, add reactions, use @mentions
5. **Message Expiration**: Set expiration times and watch messages disappear automatically

## 🏗️ Implementation Notes

### Performance Optimizations

1. **Efficient Re-renders**: Proper React hooks dependencies and memoization
2. **Memory Management**: Automatic cleanup of timeouts and intervals
3. **Smart Filtering**: Only broadcast necessary state changes
4. **Debounced Updates**: Typing indicators use debouncing to reduce message frequency
5. **Lazy Loading**: Components only render after client-side hydration

### Error Handling & Edge Cases

1. **Tab Closure**: Graceful cleanup with `beforeunload` events
2. **Network Issues**: Robust message retry and state recovery
3. **Concurrent Updates**: Conflict resolution for simultaneous changes
4. **Invalid Data**: Input validation and sanitization
5. **Memory Leaks**: Proper cleanup of all timers and event listeners

## 🎯 Bonus Features Implemented

✅ **User Avatar System**: Color-coded avatars with status indicators  
✅ **Responsive Layout**: Mobile-first design with CSS Grid  
✅ **Loading States**: Professional loading screen with spinner  
✅ **Activity Feed**: Real-time user presence and typing indicators  
✅ **Creative Features**: Emoji reactions and @mentions system  
✅ **Great UX**: Smooth animations, intuitive interactions, professional polish
