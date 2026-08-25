
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { getUsers, getMessages, sendMessage } from '../services/api';
import { MOCK_OTHER_USERS } from '../constants';

interface ChatProps {
  user: User;
}

const Chat: React.FC<ChatProps> = ({ user }) => {
  const [contacts, setContacts] = useState<User[]>([]);
  const [selectedContact, setSelectedContact] = useState<User | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [messageText, setMessageText] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  // Add friend / search states
  const [isAddFriendOpen, setIsAddFriendOpen] = useState(false);
  const [allDbUsers, setAllDbUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileChat, setShowMobileChat] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load contacts from DB
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const users = await getUsers();
        const normalized = users.map((u: any) => ({ ...u, id: u._id || u.id }));
        setAllDbUsers(normalized);

        // Initial contacts list
        if (normalized.length > 0) {
          setContacts(normalized);
          setSelectedContact(normalized[0]);
        } else {
          // Fallback to mock users if DB is empty
          setContacts(MOCK_OTHER_USERS);
          setSelectedContact(MOCK_OTHER_USERS[0]);
        }
      } catch (err) {
        console.error('Failed to load contacts, using fallback:', err);
        setContacts(MOCK_OTHER_USERS);
        setSelectedContact(MOCK_OTHER_USERS[0]);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  // Load messages when a contact is selected
  useEffect(() => {
    if (!selectedContact) return;
    const fetchMessages = async () => {
      try {
        const msgs = await getMessages(selectedContact.id);
        setMessages(msgs);
      } catch (err) {
        // Fallback sample messages if server is unreachable
        setMessages([
          { _id: '1', senderId: selectedContact.id, text: `Hey! Excited to connect on SkillSwap. What skills are you working on?`, createdAt: new Date(Date.now() - 3600000).toISOString() },
          { _id: '2', senderId: user.id, text: `Hi ${selectedContact.name}! I saw your profile and wanted to discuss a skill swap.`, createdAt: new Date(Date.now() - 1800000).toISOString() },
        ]);
      }
    };
    fetchMessages();
  }, [selectedContact, user.id]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!messageText.trim() || !selectedContact || sending) return;
    setSending(true);

    const tempMsg = {
      _id: Date.now().toString(),
      senderId: user.id,
      text: messageText.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages(prev => [...prev, tempMsg]);
    setMessageText('');

    try {
      const saved = await sendMessage(selectedContact.id, tempMsg.text);
      setMessages(prev => prev.map(m => m._id === tempMsg._id ? saved : m));
    } catch (err) {
      // Keep optimistic message locally if offline
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleAddFriend = (newFriend: User) => {
    if (!contacts.some(c => c.id === newFriend.id)) {
      setContacts(prev => [newFriend, ...prev]);
    }
    setSelectedContact(newFriend);
    setShowMobileChat(true);
    setIsAddFriendOpen(false);
  };

  const handleAddDemoFriends = () => {
    const combined = [...contacts];
    MOCK_OTHER_USERS.forEach(m => {
      if (!combined.some(c => c.id === m.id)) combined.push(m);
    });
    setContacts(combined);
    if (!selectedContact && combined.length > 0) setSelectedContact(combined[0]);
    setIsAddFriendOpen(false);
  };

  const formatTime = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const isMine = (msg: any) => {
    const sid = msg.senderId?._id || msg.senderId;
    return sid === user.id || sid?.toString() === user.id;
  };

  const filteredSearchUsers = allDbUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.skillsOffered.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-4">
      {/* Top action bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Messages & Chat</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Connect and collaborate with your skill swap partners.</p>
        </div>
        <button
          onClick={() => setIsAddFriendOpen(true)}
          className="gradient-bg text-white px-5 py-2.5 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all flex items-center space-x-2"
        >
          <span>➕</span>
          <span>Add Friend</span>
        </button>
      </div>

      {/* Main Chat Box */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 h-[calc(100vh-14rem)] flex overflow-hidden shadow-2xl shadow-indigo-100/20 relative">
        
        {/* Sidebar - Contacts List */}
        <div className={`w-full md:w-80 border-r border-slate-100 dark:border-slate-800 flex flex-col bg-white dark:bg-slate-900 ${showMobileChat ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Contacts ({contacts.length})</h3>
            <button
              onClick={() => setIsAddFriendOpen(true)}
              className="p-2 text-indigo-600 dark:text-brandLime hover:bg-indigo-50 dark:hover:bg-white/5 rounded-xl transition-colors text-xs font-bold"
            >
              + Find
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading && (
              <div className="p-4 space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center space-x-3 animate-pulse">
                    <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
                      <div className="h-2 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && contacts.length === 0 && (
              <div className="p-8 text-center space-y-4">
                <p className="text-slate-400 text-sm">No contacts yet.</p>
                <button
                  onClick={handleAddDemoFriends}
                  className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-bold hover:bg-indigo-100"
                >
                  Load Demo Mentors
                </button>
              </div>
            )}

            {contacts.map(u => (
              <button 
                key={u.id}
                onClick={() => {
                  setSelectedContact(u);
                  setShowMobileChat(true);
                }}
                className={`w-full p-4 flex items-center space-x-3 transition-colors text-left ${selectedContact?.id === u.id ? 'bg-indigo-50 dark:bg-slate-800/80 border-r-4 border-indigo-600 dark:border-brandLime' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'}`}
              >
                <div className="relative shrink-0">
                  <img src={u.avatar} className="w-12 h-12 rounded-2xl object-cover" alt={u.name} />
                  <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline">
                    <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{u.name}</p>
                    <span className="text-[10px] text-slate-400">Online</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {u.skillsOffered[0]?.name ? `Teaches: ${u.skillsOffered[0].name}` : 'Ready to swap skills'}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className={`flex-1 flex-col bg-slate-50/50 dark:bg-slate-950 ${showMobileChat ? 'flex' : 'hidden md:flex'}`}>
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <div className="p-4 px-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* Mobile Back Button */}
                  <button 
                    onClick={() => setShowMobileChat(false)}
                    className="md:hidden p-2 text-slate-400 hover:text-white"
                  >
                    ←
                  </button>
                  <img src={selectedContact.avatar} className="w-10 h-10 rounded-xl object-cover" alt={selectedContact.name} />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{selectedContact.name}</p>
                    <p className="text-[10px] font-bold text-green-500 uppercase">Online • Student Mentor</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setIsAddFriendOpen(true)}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-xs font-bold hover:bg-indigo-50 dark:hover:bg-slate-700"
                  >
                    + Find More
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="text-center my-2">
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest bg-white dark:bg-slate-800 px-4 py-1.5 rounded-full border border-slate-100 dark:border-slate-700 shadow-sm">
                    SkillSwap Encrypted Session
                  </span>
                </div>

                {messages.map((m, idx) => (
                  <div key={m._id || idx} className={`flex ${isMine(m) ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] p-4 rounded-3xl text-sm ${
                      isMine(m) 
                      ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-500/10' 
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-700 rounded-tl-none shadow-sm'
                    }`}>
                      <p className="leading-relaxed">{m.text}</p>
                      <p className={`text-[10px] mt-1.5 text-right font-medium ${isMine(m) ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {formatTime(m.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-3 bg-slate-50 dark:bg-slate-800/80 rounded-[1.5rem] p-2 pr-4 border border-slate-200 dark:border-slate-700 focus-within:border-indigo-500 transition-colors">
                  <input 
                    type="text" 
                    placeholder={`Message ${selectedContact.name}...`} 
                    className="flex-1 bg-transparent text-sm focus:outline-none text-slate-800 dark:text-white py-2 px-3 placeholder:text-slate-400"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <button 
                    onClick={handleSend}
                    disabled={sending || !messageText.trim()}
                    className="bg-indigo-600 dark:bg-brandLime text-white dark:text-black px-5 py-2.5 rounded-xl font-bold text-xs hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                  >
                    Send 🚀
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
              <span className="text-6xl mb-4">💬</span>
              <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-2">Select a Contact</h3>
              <p className="text-sm max-w-sm">Choose a friend from the left sidebar or click "+ Add Friend" to start chatting.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Friend / Search Modal */}
      {isAddFriendOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">Add Friends to Chat</h3>
              <button 
                onClick={() => setIsAddFriendOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
              />
            </div>

            {/* Registered Users List */}
            <div className="max-h-60 overflow-y-auto space-y-2">
              <p className="text-xs font-bold uppercase text-slate-400 tracking-wider">Community Members</p>
              {filteredSearchUsers.map(u => (
                <div key={u.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center space-x-3">
                    <img src={u.avatar} className="w-10 h-10 rounded-xl object-cover" alt={u.name} />
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-white">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.skillsOffered[0]?.name || 'Student'}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddFriend(u)}
                    className="px-3 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700"
                  >
                    Chat
                  </button>
                </div>
              ))}

              {filteredSearchUsers.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No matching users found in DB.</p>
              )}
            </div>

            {/* Add Demo Friends shortcut */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-xs text-slate-400">Want sample contacts?</span>
              <button
                onClick={handleAddDemoFriends}
                className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-brandLime rounded-xl text-xs font-bold hover:bg-indigo-100"
              >
                + Add Demo Friends
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chat;
