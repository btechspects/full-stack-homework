import React, { useState } from 'react';
import { Message, User } from '../../types/collaboration';
import { formatTimestamp, getTimeUntilExpiry, getReactionCounts, hasUserReacted, replaceMentionsWithHighlight } from '../../utils/collaboration';
import { EMOJI_REACTIONS } from '../../constants/collaboration';
import ReactionButton from './ReactionButton';
import EmojiPickerButton from './EmojiPickerButton';

interface MessageBoxProps {
  message: Message;
  currentUser: User;
  availableUsers: User[];
  onDeleteMessage: (messageId: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
}

export default function MessageBox({ message, currentUser, availableUsers, onDeleteMessage, onAddReaction }: MessageBoxProps) {
  const [showReactions, setShowReactions] = useState(false);
  const isOwnMessage = message.userId === currentUser.id;
  const reactionCounts = getReactionCounts(message.reactions);

  return (
    <div 
      className={`group relative max-w-[80%] p-2 rounded-lg break-words ${
        isOwnMessage
          ? 'self-end bg-blue-500 text-white' 
          : 'self-start bg-gray-200 text-gray-800'
      }`}
    >
      <div className="flex items-center gap-2 text-xs mb-1 opacity-80">
        <span className="font-semibold">{message.userName}</span>
        <span className="text-[10px]">{formatTimestamp(message.timestamp)}</span>
        {message.expiresAt && (
          <span className={`text-[10px] italic ${
            isOwnMessage ? 'text-yellow-200' : 'text-orange-500'
          }`}>
            Expires in {getTimeUntilExpiry(message.expiresAt)}
          </span>
        )}
      </div>
      <div 
        className="whitespace-pre-wrap text-sm leading-relaxed"
        dangerouslySetInnerHTML={{
          __html: replaceMentionsWithHighlight(message.content, availableUsers)
        }}
      />
      
      {Object.keys(reactionCounts).length > 0 && (
        <div className="flex flex-wrap gap-1 mt-2">
          {Object.entries(reactionCounts).map(([emoji, { count, users }]) => (
            <ReactionButton
              key={emoji}
              emoji={emoji}
              count={count}
              users={users}
              isUserReacted={hasUserReacted(message.reactions, emoji, currentUser.id)}
              onClick={() => onAddReaction(message.id, emoji)}
            />
          ))}
        </div>
      )}
      
      <div className="relative">
        <button
          className="absolute -bottom-7 right-1 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full text-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => setShowReactions(!showReactions)}
          onBlur={() => setTimeout(() => setShowReactions(false), 150)}
          aria-label="Add reaction"
        >
          😊
        </button>
        
        {showReactions && (
          <div 
            className={`absolute bottom-2 bg-white border border-gray-300 rounded-lg shadow-lg p-2 flex gap-1 z-10 ${
              isOwnMessage ? 'right-0' : 'left-0'
            }`}
            onMouseDown={(e) => e.preventDefault()}
          >
            {EMOJI_REACTIONS.map(emoji => (
              <EmojiPickerButton
                key={emoji}
                emoji={emoji}
                onClick={() => {
                  onAddReaction(message.id, emoji);
                  setShowReactions(false);
                }}
              />
            ))}
          </div>
        )}
      </div>
      {isOwnMessage && (
        <button 
          className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity z-20"
          onClick={() => onDeleteMessage(message.id)}
          aria-label="Delete message"
        >
          ×
        </button>
      )}
    </div>
  );
}
