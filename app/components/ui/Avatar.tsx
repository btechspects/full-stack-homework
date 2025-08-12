import React from 'react';
import { User, UserStatus } from '../../types/collaboration';
import { getUserStatus } from '../../utils/collaboration';

interface AvatarProps {
  user: User;
  size?: 'sm' | 'md' | 'lg';
  showStatus?: boolean;
}

export default function Avatar({ user, size = 'md', showStatus = true }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  const statusSizeClasses = {
    sm: 'w-2 h-2 -bottom-0.5 -right-0.5',
    md: 'w-3 h-3 -bottom-0.5 -right-0.5',
    lg: 'w-4 h-4 -bottom-1 -right-1'
  };

  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case UserStatus.ONLINE:
        return 'bg-green-500';
      case UserStatus.IDLE:
        return 'bg-yellow-500';
      case UserStatus.AWAY:
        return 'bg-orange-500';
      case UserStatus.OFFLINE:
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  return (
    <div className={`relative ${sizeClasses[size]} rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold`}>
      {showStatus && (
        <div className={`absolute ${statusSizeClasses[size]} rounded-full border-2 border-white ${getStatusColor(getUserStatus(user))}`} />
      )}
      <span>
        {user.name.charAt(0).toUpperCase()}
      </span>
    </div>
  );
}
