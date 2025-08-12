import { useState, useCallback } from 'react';
import { CounterAction } from '../types/collaboration';
import { MESSAGE_TYPES } from '../constants/collaboration';

export function useSharedCounter(
  currentUserId: string,
  currentUserName: string,
  broadcastMessage: (type: string, data: any) => void
) {
  const [counter, setCounter] = useState(0);
  const [lastCounterAction, setLastCounterAction] = useState<CounterAction | undefined>();

  const incrementCounter = useCallback(() => {
    const action: CounterAction = {
      userId: currentUserId,
      userName: currentUserName,
      timestamp: Date.now(),
      action: 'increment'
    };

    setCounter(prev => prev + 1);
    setLastCounterAction(action);
    broadcastMessage(MESSAGE_TYPES.COUNTER, action);
  }, [currentUserId, currentUserName, broadcastMessage]);

  const decrementCounter = useCallback(() => {
    const action: CounterAction = {
      userId: currentUserId,
      userName: currentUserName,
      timestamp: Date.now(),
      action: 'decrement'
    };

    setCounter(prev => prev - 1);
    setLastCounterAction(action);
    broadcastMessage(MESSAGE_TYPES.COUNTER, action);
  }, [currentUserId, currentUserName, broadcastMessage]);

  const handleCounterUpdate = useCallback((action: CounterAction) => {
    setCounter(prev => action.action === 'increment' ? prev + 1 : prev - 1);
    setLastCounterAction(action);
  }, []);

  const mergeCounterState = useCallback((incomingCounter: number, incomingAction?: CounterAction) => {
    setCounter(prev => Math.max(prev, incomingCounter));
    if (incomingAction) {
      setLastCounterAction(prev => {
        if (!prev || incomingAction.timestamp > prev.timestamp) {
          return incomingAction;
        }
        return prev;
      });
    }
  }, []);

  return {
    counter,
    lastCounterAction,
    incrementCounter,
    decrementCounter,
    handleCounterUpdate,
    mergeCounterState
  };
}
