import React, { useState, useRef, useEffect } from 'react';
import { Message, User } from '../types/collaboration';
import { getSuggestions } from '../utils/collaboration';
import MessageBox from './ui/MessageBox';
import MentionAutocomplete from './ui/MentionAutocomplete';

interface RealTimeChatProps {
  messages: Message[];
  currentUser: User;
  typingUsers: User[];
  availableUsers: User[];
  onSendMessage: (content: string, expirationMinutes?: number) => void;
  onDeleteMessage: (messageId: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
  onSetTypingStatus: (isTyping: boolean) => void;
}

export default function RealTimeChat({
  messages,
  currentUser,
  typingUsers,
  availableUsers,
  onSendMessage,
  onDeleteMessage,
  onAddReaction,
  onSetTypingStatus,
}: RealTimeChatProps) {
  const [messageText, setMessageText] = useState('');
  const [expirationMinutes, setExpirationMinutes] = useState<number | undefined>();
  const [mentionSuggestions, setMentionSuggestions] = useState<User[]>([]);
  const [mentionQuery, setMentionQuery] = useState('');
  const [mentionStartIndex, setMentionStartIndex] = useState(-1);
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [autocompletePosition, setAutocompletePosition] = useState({ top: 0, left: 0 });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      onSendMessage(messageText, expirationMinutes);
      setMessageText('');
      setExpirationMinutes(undefined);
      onSetTypingStatus(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursorPosition = e.target.selectionStart;
    
    setMessageText(value);
    
    const textBeforeCursor = value.substring(0, cursorPosition);
    const mentionMatch = textBeforeCursor.match(/@([a-zA-Z0-9_-]*)$/);
    
    if (mentionMatch) {
      const query = mentionMatch[1];
      const mentionStart = cursorPosition - mentionMatch[0].length;
      
      setMentionQuery(query);
      setMentionStartIndex(mentionStart);
      setSelectedSuggestionIndex(0);
      
      const suggestions = getSuggestions(query, availableUsers, currentUser.id);
      setMentionSuggestions(suggestions);
      
      if (textareaRef.current && suggestions.length > 0) {
        const textarea = textareaRef.current;
        const style = window.getComputedStyle(textarea);
        const lineHeight = parseInt(style.lineHeight);
        const rect = textarea.getBoundingClientRect();
        
        setAutocompletePosition({
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX
        });
      }
    } else {
      setMentionSuggestions([]);
      setMentionQuery('');
      setMentionStartIndex(-1);
    }
    
    if (value.trim()) {
      onSetTypingStatus(true);
    } else {
      onSetTypingStatus(false);
    }
  };

  const handleMentionSelect = (user: User) => {
    if (mentionStartIndex >= 0) {
      const beforeMention = messageText.substring(0, mentionStartIndex);
      const afterMention = messageText.substring(mentionStartIndex + mentionQuery.length + 1);
      const newText = `${beforeMention}@${user.name} ${afterMention}`;
      
      setMessageText(newText);
      setMentionSuggestions([]);
      setMentionQuery('');
      setMentionStartIndex(-1);
      
      setTimeout(() => {
        if (textareaRef.current) {
          const newCursorPosition = beforeMention.length + user.name.length + 2;
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(newCursorPosition, newCursorPosition);
        }
      }, 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (mentionSuggestions.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev < mentionSuggestions.length - 1 ? prev + 1 : 0
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedSuggestionIndex(prev => 
          prev > 0 ? prev - 1 : mentionSuggestions.length - 1
        );
        return;
      }
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        handleMentionSelect(mentionSuggestions[selectedSuggestionIndex]);
        return;
      }
      if (e.key === 'Escape') {
        setMentionSuggestions([]);
        setMentionQuery('');
        setMentionStartIndex(-1);
        return;
      }
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 h-[calc(100vh-200px)] flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        Real-time Chat
      </h3>
      
      <div className="flex-1 overflow-hidden bg-white rounded-md border border-gray-200">
        <div className="h-full overflow-y-auto p-3 flex flex-col gap-3">
          {messages.map(message => (
            <MessageBox
              key={message.id}
              message={message}
              currentUser={currentUser}
              availableUsers={availableUsers}
              onDeleteMessage={onDeleteMessage}
              onAddReaction={onAddReaction}
            />
          ))}
          
          {typingUsers.length > 0 && (
            <div className="self-start p-2 bg-gray-100 rounded-lg italic text-gray-600 text-sm">
              <div className="flex items-center gap-1">
                {typingUsers.map(user => user.name).join(', ')} 
                {typingUsers.length === 1 ? ' is' : ' are'} typing
                <span className="flex gap-0.5 ml-1">
                  <span className="w-0.5 h-0.5 bg-gray-600 rounded-full animate-typing"></span>
                  <span className="w-0.5 h-0.5 bg-gray-600 rounded-full animate-typing" style={{animationDelay: '-0.32s'}}></span>
                  <span className="w-0.5 h-0.5 bg-gray-600 rounded-full animate-typing" style={{animationDelay: '-0.16s'}}></span>
                </span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2">
        <div className="flex justify-end">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <label htmlFor="expiration">Auto-delete after:</label>
            <select 
              id="expiration"
              value={expirationMinutes || ''} 
              onChange={(e) => setExpirationMinutes(e.target.value ? Number(e.target.value) : undefined)}
              className="px-1.5 py-0.5 border border-gray-300 rounded text-xs"
            >
              <option value="">Never</option>
              <option value="1">1 minute</option>
              <option value="5">5 minutes</option>
              <option value="15">15 minutes</option>
              <option value="60">1 hour</option>
            </select>
          </div>
        </div>
        
        <div className="flex gap-2">
          <textarea
            ref={textareaRef}
            value={messageText}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
            rows={3}
            className="flex-1 p-2 border border-gray-300 rounded-md resize-y font-inherit text-sm text-gray-900 bg-white focus:outline-none focus:border-blue-500"
          />
          <button 
            type="submit" 
            disabled={!messageText.trim()}
            className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium text-sm hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed self-end"
          >
            Send
          </button>
        </div>
      </form>
      
      <MentionAutocomplete
        suggestions={mentionSuggestions}
        onSelect={handleMentionSelect}
        position={autocompletePosition}
        selectedIndex={selectedSuggestionIndex}
      />
    </div>
  );
}
