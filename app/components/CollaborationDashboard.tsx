'use client';

import React, { useState, useEffect } from 'react';
import { useCollaborativeSession } from '../hooks/useCollaborativeSession';
import UserPresence from './UserPresence';
import SharedCounter from './SharedCounter';
import RealTimeChat from './RealTimeChat';

export default function CollaborationDashboard() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const {
    users,
    messages,
    counter,
    lastCounterAction,
    typingUsers,
    currentUser,
    sendMessage,
    deleteMessage,
    addReaction,
    incrementCounter,
    decrementCounter,
    setTypingStatus,
  } = useCollaborativeSession();

  const handleIncrement = () => incrementCounter();
  const handleDecrement = () => decrementCounter();

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-5 font-sans flex items-center justify-center">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold">Loading Collaboration Dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-5 font-sans">
      <header className="text-center mb-8 text-white">
        <h1 className="text-4xl font-bold mb-2 drop-shadow-lg">
          Cross-Tab Collaboration Dashboard
        </h1>
        <p className="text-lg opacity-90 font-normal">
          Open this page in multiple tabs to see real-time synchronization in action!
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-5 max-w-6xl mx-auto">
        <div className="flex flex-col order-2 lg:order-1">
          <UserPresence users={users} currentUser={currentUser} />
          <SharedCounter 
            counter={counter}
            lastCounterAction={lastCounterAction}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
        </div>

        <div className="flex flex-col order-1 lg:order-2">
          <RealTimeChat
            messages={messages}
            currentUser={currentUser}
            typingUsers={typingUsers}
            availableUsers={users}
            onSendMessage={sendMessage}
            onDeleteMessage={deleteMessage}
            onAddReaction={addReaction}
            onSetTypingStatus={setTypingStatus}
          />
        </div>
      </div>
    </div>
  );
}
