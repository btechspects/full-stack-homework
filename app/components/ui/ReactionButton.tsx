import React from 'react';

interface ReactionButtonProps {
  emoji: string;
  count: number;
  users: string[];
  isUserReacted: boolean;
  onClick: () => void;
}

export default function ReactionButton({ 
  emoji, 
  count, 
  users, 
  isUserReacted, 
  onClick 
}: ReactionButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-colors ${
        isUserReacted
          ? 'bg-blue-100 text-blue-700 border border-blue-300'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
      title={`Reacted by: ${users.join(', ')}`}
    >
      <span>{emoji}</span>
      <span className="font-medium">{count}</span>
    </button>
  );
}
