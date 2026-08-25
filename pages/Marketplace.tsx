
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { CATEGORIES } from '../constants';
import { getUsers, createSwap } from '../services/api';

interface MarketplaceProps {
  user: User;
}

const Marketplace: React.FC<MarketplaceProps> = ({ user }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [proposingTo, setProposingTo] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getUsers();
        setAllUsers(users.map((u: any) => ({ ...u, id: u._id || u.id })));
      } catch (err) {
        console.error('Failed to fetch users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = allUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.skillsOffered.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || u.skillsOffered.some(s => s.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const handleProposeSwap = async (targetUser: User) => {
    if (!user.skillsOffered[0] || !targetUser.skillsOffered[0]) return;
    setProposingTo(targetUser.id);
    try {
      await createSwap({
        targetId: targetUser.id,
        skillOffered: user.skillsOffered[0],
        skillWanted: targetUser.skillsOffered[0],
        message: `Hi ${targetUser.name}! I'd love to swap skills with you.`,
      });
      setSuccessMsg(`Swap proposed to ${targetUser.name}! 🎉`);
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err: any) {
      setSuccessMsg(err.message || 'Failed to send proposal.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } finally {
      setProposingTo(null);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* Success Toast */}
      {successMsg && (
        <div className="fixed top-6 right-6 z-50 bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow-2xl font-semibold text-sm animate-in slide-in-from-right">
          {successMsg}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Skill Marketplace</h2>
          <p className="text-slate-500">Browse skills offered by your fellow students.</p>
        </div>
        <div className="flex items-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-2 w-full md:w-96 shadow-sm">
          <svg className="w-5 h-5 text-slate-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search for a skill (e.g. Photoshop)..." 
            className="flex-1 bg-transparent text-sm focus:outline-none dark:text-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setSelectedCategory('All')}
          className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
            selectedCategory === 'All' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:bg-slate-50'
          }`}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 p-6 animate-pulse">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-200 dark:bg-slate-700" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-lg w-3/4" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-lg w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-lg" />
                <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-lg w-4/5" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map(u => (
            <div key={u.id} className="bg-white dark:bg-slate-800/80 rounded-3xl border border-slate-100 dark:border-slate-700 p-6 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group overflow-hidden relative">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img src={u.avatar} className="w-12 h-12 rounded-2xl object-cover" alt={u.name} />
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white">{u.name}</h4>
                    <div className="flex items-center text-amber-400">
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <span className="text-[10px] text-slate-500 ml-1 font-bold">{u.rating} ({u.swapsCompleted} swaps)</span>
                    </div>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lv. {u.level}</div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Teaching</span>
                  <div className="flex flex-wrap gap-2">
                    {u.skillsOffered.map(s => (
                      <span key={s.id} className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg text-xs font-bold">{s.name}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Looking For</span>
                  <div className="flex flex-wrap gap-2">
                    {u.skillsWanted.map(s => (
                      <span key={s.id} className="px-3 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg text-xs font-bold">{s.name}</span>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => handleProposeSwap(u)}
                disabled={proposingTo === u.id}
                className="w-full mt-6 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white py-3 rounded-2xl font-bold hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-60"
              >
                {proposingTo === u.id ? 'Sending...' : 'Propose Swap'}
              </button>
            </div>
          ))}

          {filteredUsers.length === 0 && !loading && (
            <div className="col-span-full py-20 flex flex-col items-center text-slate-400">
              <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xl font-medium">No mentors found for this filter</p>
              <p className="text-sm">Try searching for a different skill or category</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Marketplace;
