import { useState, useCallback, useRef, useEffect } from 'react';
import { Message } from '../types/collaboration';
import { generateMessageId, calculateExpirationTime, extractMentions, toggleReaction } from '../utils/collaboration';
import { MESSAGE_TYPES } from '../constants/collaboration';

export function useChat(
  currentUserId: string,
  currentUserName: string,
  broadcastMessage: (type: string, data: any) => void,
) {
  const [messages, setMessages] = useState<Message[]>([]);
  const timeoutsRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const scheduleMessageExpiration = useCallback((messageId: string, expiresAt: number) => {
    const now = Date.now();
    const delay = expiresAt - now;
    
    if (delay > 0) {
      const timeout = setTimeout(() => {
        setMessages(prev => prev.filter(msg => msg.id !== messageId));
        timeoutsRef.current.delete(messageId);
      }, delay);
      
      timeoutsRef.current.set(messageId, timeout);
    }
  }, []);

  const clearMessageTimeout = useCallback((messageId: string) => {
    const timeout = timeoutsRef.current.get(messageId);
    if (timeout) {
      clearTimeout(timeout);
      timeoutsRef.current.delete(messageId);
    }
  }, []);

  const sendMessage = useCallback((content: string, expirationMinutes?: number) => {
    const mentions = extractMentions(content);
    const message: Message = {
      id: generateMessageId(),
      userId: currentUserId,
      userName: currentUserName,
      content: content.trim(),
      timestamp: Date.now(),
      expiresAt: expirationMinutes ? calculateExpirationTime(expirationMinutes) : undefined,
      reactions: [],
      mentions
    };

    setMessages(prev => [...prev, message]);
    broadcastMessage(MESSAGE_TYPES.MESSAGE, message);
    
    if (message.expiresAt) {
      scheduleMessageExpiration(message.id, message.expiresAt);
    }
  }, [currentUserId, currentUserName, broadcastMessage, scheduleMessageExpiration]);

  const addReaction = useCallback((messageId: string, emoji: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const updatedReactions = toggleReaction(msg, emoji, currentUserId, currentUserName);
        const updatedMessage = { ...msg, reactions: updatedReactions };
        broadcastMessage(MESSAGE_TYPES.MESSAGE_REACTION, {
          messageId,
          emoji,
          userId: currentUserId,
          userName: currentUserName,
          reactions: updatedReactions
        });
        return updatedMessage;
      }
      return msg;
    }));
  }, [currentUserId, currentUserName, broadcastMessage]);

  const handleIncomingReaction = useCallback((data: {
    messageId: string;
    emoji: string;
    userId: string;
    userName: string;
    reactions: any[];
  }) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === data.messageId) {
        return { ...msg, reactions: data.reactions };
      }
      return msg;
    }));
  }, []);

  const deleteMessage = useCallback((messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
    clearMessageTimeout(messageId);
    broadcastMessage(MESSAGE_TYPES.DELETE_MESSAGE, { messageId });
  }, [broadcastMessage, clearMessageTimeout]);

  const handleIncomingMessage = useCallback((message: Message) => {
    setMessages(prev => {
      if (prev.some(msg => msg.id === message.id)) {
        return prev;
      }
      return [...prev, message];
    });
    
    if (message.expiresAt) {
      scheduleMessageExpiration(message.id, message.expiresAt);
    }
  }, [scheduleMessageExpiration]);

  const handleMessageDeletion = useCallback((data: { messageId: string }) => {
    setMessages(prev => prev.filter(msg => msg.id !== data.messageId));
    clearMessageTimeout(data.messageId);
  }, [clearMessageTimeout]);

  const mergeMessages = useCallback((incomingMessages: Message[]) => {
    setMessages(prev => {
      const newMessages = incomingMessages.filter(msg => 
        !prev.some(existingMsg => existingMsg.id === msg.id)
      );
      
      newMessages.forEach(msg => {
        if (msg.expiresAt) {
          scheduleMessageExpiration(msg.id, msg.expiresAt);
        }
      });
      
      return [...prev, ...newMessages];
    });
  }, [scheduleMessageExpiration]);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
      timeoutsRef.current.clear();
    };
  }, []);

  return {
    messages,
    sendMessage,
    deleteMessage,
    addReaction,
    handleIncomingMessage,
    handleIncomingReaction,
    handleMessageDeletion,
    mergeMessages
  };
}
