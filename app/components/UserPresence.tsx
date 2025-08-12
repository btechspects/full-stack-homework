import React from 'react';
import { User } from '../types/collaboration';
import { formatLastActivity } from '../utils/collaboration';
import Avatar from './ui/Avatar';

interface UserPresenceProps {
  users: User[];
  currentUser: User;
}

export default function UserPresence({ users, currentUser }: UserPresenceProps) {

  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-5">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        Active Users ({users.length})
      </h3>
      <div className="flex flex-col gap-2">
        {users.map(user => (
          <div 
            key={user.id} 
            className={`flex items-center p-2 rounded-md border ${
              user.id === currentUser.id 
                ? 'bg-blue-50 border-blue-200' 
                : 'bg-white border-gray-200'
            }`}
          >
            <div className="flex items-center gap-3 w-full">
              <Avatar user={user} size="md" showStatus={true} />
              <div className="flex-1">
                <div className="font-medium text-gray-800 text-sm flex items-center gap-2">
                  {user.name}
                  {user.id === currentUser.id && ' (You)'}
                  {user.isTyping && (
                    <span className="flex items-center gap-1 text-blue-500 text-xs italic">
                      <span className="flex gap-0.5">
                        <span className="w-0.5 h-0.5 bg-blue-500 rounded-full animate-typing"></span>
                        <span className="w-0.5 h-0.5 bg-blue-500 rounded-full animate-typing" style={{animationDelay: '-0.32s'}}></span>
                        <span className="w-0.5 h-0.5 bg-blue-500 rounded-full animate-typing" style={{animationDelay: '-0.16s'}}></span>
                      </span>
                      typing...
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-600 mt-0.5">
                  Last active: {formatLastActivity(user.lastActivity)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
