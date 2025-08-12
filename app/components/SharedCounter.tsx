import React from 'react';
import { CounterAction } from '../types/collaboration';
import { formatTimestampFull } from '../utils/collaboration';

interface SharedCounterProps {
  counter: number;
  lastCounterAction?: CounterAction;
  onIncrement: () => void;
  onDecrement: () => void;
}

export default function SharedCounter({ 
  counter, 
  lastCounterAction, 
  onIncrement, 
  onDecrement 
}: SharedCounterProps) {

  return (
    <div className="bg-gray-50 rounded-lg p-5 mb-5 text-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Shared Counter
      </h3>
      
      <div className="flex flex-col items-center gap-4">
        <div className="text-5xl font-bold text-blue-500 font-mono min-w-[120px] p-4 bg-white rounded-lg border-2 border-gray-200">
          {counter}
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={onDecrement}
            className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 active:scale-95 text-white text-2xl font-bold flex items-center justify-center transition-all duration-200 hover:scale-105"
            aria-label="Decrement counter"
          >
            −
          </button>
          <button 
            onClick={onIncrement}
            className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 text-white text-2xl font-bold flex items-center justify-center transition-all duration-200 hover:scale-105"
            aria-label="Increment counter"
          >
            +
          </button>
        </div>
      </div>

      {lastCounterAction && (
        <div className="mt-4 p-2 bg-white rounded-md border border-gray-200 text-xs text-gray-600">
          <div className="mb-0.5">
            Last {lastCounterAction.action} by{' '}
            <strong className="text-gray-800">{lastCounterAction.userName}</strong>
          </div>
          <div className="text-gray-500">
            at {formatTimestampFull(lastCounterAction.timestamp)}
          </div>
        </div>
      )}
    </div>
  );
}
