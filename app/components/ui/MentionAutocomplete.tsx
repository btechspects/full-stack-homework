import React from 'react';
import { User } from '../../types/collaboration';
import Avatar from './Avatar';

interface MentionAutocompleteProps {
  suggestions: User[];
  onSelect: (user: User) => void;
  position: { top: number; left: number };
  selectedIndex: number;
}

export default function MentionAutocomplete({ 
  suggestions, 
  onSelect, 
  position, 
  selectedIndex 
}: MentionAutocompleteProps) {
  if (suggestions.length === 0) return null;

  return (
    <div 
      className="absolute bg-white border border-gray-300 rounded-lg shadow-lg py-1 z-50 min-w-48"
      style={{ 
        top: position.top, 
        left: position.left 
      }}
    >
      {suggestions.map((user, index) => (
        <button
          key={user.id}
          onClick={() => onSelect(user)}
          className={`w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2 transition-colors ${
            index === selectedIndex ? 'bg-blue-50 text-blue-700' : 'text-gray-800'
          }`}
        >
          <Avatar user={user} size="sm" showStatus={false} />
          <span className="font-medium">{user.name}</span>
        </button>
      ))}
    </div>
  );
}
