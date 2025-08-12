import { useState, useCallback, useRef, useEffect } from 'react';
import { User } from '../types/collaboration';
import { MESSAGE_TYPES, USER_CLEANUP_INTERVAL, HEARTBEAT_INTERVAL, TYPING_TIMEOUT } from '../constants/collaboration';

export function useUserPresence(
  currentUserId: string,
  currentUserName: string,
  broadcastMessage: (type: string, data: any) => void
) {
  const [users, setUsers] = useState<Record<string, User>>({});
  const [isTyping, setIsTyping] = useState(false);
  
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const heartbeatRef = useRef<NodeJS.Timeout | null>(null);

  const updateUserPresence = useCallback(() => {
    const userData: User = {
      id: currentUserId,
      name: currentUserName,
      lastActivity: Date.now(),
      isTyping: false
    };

    setUsers(prev => ({
      ...prev,
      [currentUserId]: userData
    }));

    broadcastMessage(MESSAGE_TYPES.USER_UPDATE, userData);
  }, [currentUserId, currentUserName, broadcastMessage]);

  const setTypingStatus = useCallback((typing: boolean) => {
    setIsTyping(typing);
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    broadcastMessage(MESSAGE_TYPES.TYPING, {
      userId: currentUserId,
      userName: currentUserName,
      isTyping: typing,
      timestamp: Date.now()
    });

    if (typing) {
      typingTimeoutRef.current = setTimeout(() => {
        setIsTyping(false);
        broadcastMessage(MESSAGE_TYPES.TYPING, {
          userId: currentUserId,
          userName: currentUserName,
          isTyping: false,
          timestamp: Date.now()
        });
      }, TYPING_TIMEOUT);
    }
  }, [currentUserId, currentUserName, broadcastMessage]);

  const handleUserUpdate = useCallback((userData: User) => {
    setUsers(prev => ({
      ...prev,
      [userData.id]: userData
    }));
  }, []);

  const handleTypingUpdate = useCallback((data: { userId: string; userName: string; isTyping: boolean; timestamp: number }) => {
    setUsers(prev => ({
      ...prev,
      [data.userId]: {
        ...prev[data.userId],
        id: data.userId,
        name: data.userName,
        lastActivity: data.timestamp,
        isTyping: data.isTyping
      }
    }));
  }, []);

  useEffect(() => {
    const OFFLINE_CLEANUP_TIMEOUT = 600000;
    
    const interval = setInterval(() => {
      const now = Date.now();
      setUsers(prev => {
        const activeUsers = Object.fromEntries(
          Object.entries(prev).filter(([_, user]) => 
            now - user.lastActivity < OFFLINE_CLEANUP_TIMEOUT
          )
        );
        return activeUsers;
      });
    }, USER_CLEANUP_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    updateUserPresence();
    
    heartbeatRef.current = setInterval(updateUserPresence, HEARTBEAT_INTERVAL);
    
    return () => {
      if (heartbeatRef.current) {
        clearInterval(heartbeatRef.current);
      }
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [updateUserPresence]);

  return {
    users,
    isTyping,
    setTypingStatus,
    handleUserUpdate,
    handleTypingUpdate,
    updateUserPresence
  };
}
