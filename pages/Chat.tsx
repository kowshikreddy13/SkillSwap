
import React, { useState } from 'react';
import { User } from '../types';
import { MOCK_OTHER_USERS } from '../constants';

interface ChatProps {
  user: User;
}

const Chat: React.FC<ChatProps> = ({ user }) => {
  const [selectedChat, setSelectedChat] = useState<User>(MOCK_OTHER_USERS[0]);
  const [message, setMessage] = useState('');

  const messages = [
    { sender: 'them', text: 'Hey Alex! I saw your proposal for the React - UX swap.', time: '10:15 AM' },
    { sender: 'you', text: 'Yeah! Your portfolio is amazing. I really need help with some Figma prototyping.', time: '10:17 AM' },
    { sender: 'them', text: 'Perfect, I can definitely help with that. And I am dying to learn how to use Framer Motion in React!', time: '10:18 AM' },
    { sender: 'them', text: 'Should we schedule our first 1-hour session for Tuesday?', time: '10:18 AM' },
  ];

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 h-[calc(100vh-12rem)] flex overflow-hidden shadow-2xl shadow-indigo-100/20">
      {/* Sidebar - Chat List */}
      <div className="w-80 border-r border-slate-100 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">Messages</h3>
        </div>
        <div className="flex-1 overflow-y-auto">
          {MOCK_OTHER_USERS.map(u => (
            <button 
              key={u.id}
              onClick={() => setSelectedChat(u)}
              className={`w-full p-4 flex items-center space-x-3 transition-colors ${selectedChat.id === u.id ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
            >
              <div className="relative">
                <img src={u.avatar} className="w-12 h-12 rounded-2xl" alt={u.name} />
                <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-baseline">
                  <p className="text-sm font-bold text-slate-800 truncate">{u.name}</p>
                  <span className="text-[10px] text-slate-400">12m</span>
                </div>
                <p className="text-xs text-slate-500 truncate">Should we schedule our first 1-hour session...</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-50/30">
        {/* Chat Header */}
        <div className="p-4 px-6 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={selectedChat.avatar} className="w-10 h-10 rounded-xl" alt={selectedChat.name} />
            <div>
              <p className="font-bold text-slate-800">{selectedChat.name}</p>
              <p className="text-[10px] font-bold text-green-500 uppercase">Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">Tuesday, March 24</span>
          </div>
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.sender === 'you' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] p-4 rounded-3xl text-sm ${
                m.sender === 'you' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-sm'
              }`}>
                <p>{m.text}</p>
                <p className={`text-[10px] mt-1 text-right ${m.sender === 'you' ? 'text-indigo-200' : 'text-slate-400'}`}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex items-center space-x-2 bg-slate-50 rounded-[1.5rem] p-2 pr-4 border border-slate-200">
            <button className="p-2 text-slate-400 hover:text-indigo-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
            <input 
              type="text" 
              placeholder="Type a message..." 
              className="flex-1 bg-transparent text-sm focus:outline-none text-slate-700 py-2"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
