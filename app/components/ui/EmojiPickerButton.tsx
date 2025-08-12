import React from 'react';

interface EmojiPickerButtonProps {
  emoji: string;
  onClick: () => void;
}

export default function EmojiPickerButton({ emoji, onClick }: EmojiPickerButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-8 h-8 hover:bg-gray-100 rounded flex items-center justify-center transition-colors"
    >
      {emoji}
    </button>
  );
}
