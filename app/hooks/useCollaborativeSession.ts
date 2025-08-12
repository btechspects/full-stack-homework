import { useState, useEffect, useCallback, useRef } from 'react';
import { useBroadcastChannel } from './useBroadcastChannel';
import { useUserPresence } from './useUserPresence';
import { useChat } from './useChat';
import { useSharedCounter } from './useSharedCounter';
import { useStateRehydration } from './useStateRehydration';
import { User, CollaborativeState, BroadcastMessage } from '../types/collaboration';
import { generateRandomUserName, generateUserId } from '../utils/collaboration';
import { DEFAULT_CHANNEL_NAME, MESSAGE_TYPES } from '../constants/collaboration';

export function useCollaborativeSession(channelName: string = DEFAULT_CHANNEL_NAME) {
  const [currentUserId] = useState(() => generateUserId());
  const [currentUserName] = useState(() => generateRandomUserName());

  const handlersRef = useRef<{
    userPresence?: ReturnType<typeof useUserPresence>;
    chat?: ReturnType<typeof useChat>;
    counter?: ReturnType<typeof useSharedCounter>;
    stateRehydration?: ReturnType<typeof useStateRehydration>;
  }>({});

  const handleMessage = useCallback((message: BroadcastMessage) => {
    const { type, data } = message;
    const handlers = handlersRef.current;
    
    switch (type) {
      case MESSAGE_TYPES.USER_UPDATE:
        handlers.userPresence?.handleUserUpdate(data);
        break;
      case MESSAGE_TYPES.TYPING:
        handlers.userPresence?.handleTypingUpdate(data);
        break;
      case MESSAGE_TYPES.MESSAGE:
        handlers.chat?.handleIncomingMessage(data);
        break;
      case MESSAGE_TYPES.DELETE_MESSAGE:
        handlers.chat?.handleMessageDeletion(data);
        break;
      case MESSAGE_TYPES.COUNTER:
        handlers.counter?.handleCounterUpdate(data);
        break;
      case MESSAGE_TYPES.STATE_REQUEST:
        handlers.stateRehydration?.handleStateRequest();
        break;
      case MESSAGE_TYPES.STATE_RESPONSE:
        handlers.stateRehydration?.handleStateResponse(data);
        break;
      case MESSAGE_TYPES.MESSAGE_REACTION:
        handlers.chat?.handleIncomingReaction(data);
        break;
    }
  }, []);

  const { broadcastMessage } = useBroadcastChannel(channelName, currentUserId, handleMessage);
  
  const userPresence = useUserPresence(currentUserId, currentUserName, broadcastMessage);
  const chat = useChat(currentUserId, currentUserName, broadcastMessage);
  const counter = useSharedCounter(currentUserId, currentUserName, broadcastMessage);

  const getCurrentState = useCallback((): CollaborativeState => ({
    users: userPresence.users,
    messages: chat.messages,
    counter: counter.counter,
    lastCounterAction: counter.lastCounterAction
  }), [userPresence.users, chat.messages, counter.counter, counter.lastCounterAction]);

  const handleStateRehydration = useCallback((incomingState: CollaborativeState) => {
    Object.entries(incomingState.users).forEach(([_, userData]) => {
      userPresence.handleUserUpdate(userData);
    });
    chat.mergeMessages(incomingState.messages);
    counter.mergeCounterState(incomingState.counter, incomingState.lastCounterAction);
  }, [userPresence, chat, counter]);

  const stateRehydration = useStateRehydration(
    broadcastMessage,
    handleStateRehydration,
    getCurrentState
  );

  useEffect(() => {
    handlersRef.current = {
      userPresence,
      chat,
      counter,
      stateRehydration
    };
  }, [userPresence, chat, counter, stateRehydration]);

  const allUsers = Object.values(userPresence.users);
  const otherUsers = allUsers.filter((user: User) => user.id !== currentUserId);
  const typingUsers = otherUsers.filter((user: User) => user.isTyping);

  return {
    users: allUsers,
    messages: chat.messages,
    counter: counter.counter,
    lastCounterAction: counter.lastCounterAction,
    typingUsers,
    currentUser: {
      id: currentUserId,
      name: currentUserName,
      lastActivity: userPresence.users[currentUserId]?.lastActivity || Date.now(),
      isTyping: userPresence.users[currentUserId]?.isTyping || false
    },
    
    sendMessage: chat.sendMessage,
    deleteMessage: chat.deleteMessage,
    addReaction: chat.addReaction,
    setTypingStatus: userPresence.setTypingStatus,
    incrementCounter: counter.incrementCounter,
    decrementCounter: counter.decrementCounter,
    updateUserPresence: userPresence.updateUserPresence
  };
}
