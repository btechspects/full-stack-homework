import { useEffect, useCallback } from 'react';
import { CollaborativeState } from '../types/collaboration';
import { MESSAGE_TYPES } from '../constants/collaboration';

export function useStateRehydration(
  broadcastMessage: (type: string, data: any) => void,
  onStateReceived: (state: CollaborativeState) => void,
  getCurrentState: () => CollaborativeState
) {
  useEffect(() => {
    const timer = setTimeout(() => {
      broadcastMessage(MESSAGE_TYPES.STATE_REQUEST, {});
    }, 100);

    return () => clearTimeout(timer);
  }, [broadcastMessage]);

  const handleStateRequest = useCallback(() => {
    const currentState = getCurrentState();
    broadcastMessage(MESSAGE_TYPES.STATE_RESPONSE, currentState);
  }, [broadcastMessage, getCurrentState]);

  const handleStateResponse = useCallback((incomingState: CollaborativeState) => {
    onStateReceived(incomingState);
  }, [onStateReceived]);

  return {
    handleStateRequest,
    handleStateResponse
  };
}
