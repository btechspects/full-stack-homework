import { useEffect, useRef, useCallback } from 'react';
import { BroadcastMessage } from '../types/collaboration';

export function useBroadcastChannel(
  channelName: string,
  currentUserId: string,
  onMessage: (message: BroadcastMessage) => void
) {
  const broadcastChannelRef = useRef<BroadcastChannel | null>(null);

  const broadcastMessage = useCallback((type: string, data: any) => {
    if (broadcastChannelRef.current) {
      broadcastChannelRef.current.postMessage({
        type,
        data,
        senderId: currentUserId,
        timestamp: Date.now()
      });
    }
  }, [currentUserId]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      broadcastChannelRef.current = new BroadcastChannel(channelName);
      
      const handleMessage = (event: MessageEvent) => {
        const message: BroadcastMessage = event.data;
        
        if (message.senderId === currentUserId) return;
        
        onMessage(message);
      };
      
      broadcastChannelRef.current.addEventListener('message', handleMessage);
      
      return () => {
        if (broadcastChannelRef.current) {
          broadcastChannelRef.current.removeEventListener('message', handleMessage);
          broadcastChannelRef.current.close();
        }
      };
    }
  }, [channelName, currentUserId, onMessage]);

  return { broadcastMessage };
}
