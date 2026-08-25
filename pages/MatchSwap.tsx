
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { getIntelligentMatches } from '../services/gemini';
import { getUsers, createSwap } from '../services/api';

interface MatchSwapProps {
  user: User;
}

const MatchSwap: React.FC<MatchSwapProps> = ({ user }) => {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [matchingStep, setMatchingStep] = useState(0);
  const [otherUsers, setOtherUsers] = useState<User[]>([]);
  const [proposingTo, setProposingTo] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await getUsers();
        setOtherUsers(users.map((u: any) => ({ ...u, id: u._id || u.id })));
      } catch (err) {
        console.error('Failed to load users for matching:', err);
      }
    };
    fetchUsers();
  }, []);

  const startMagicMatch = async () => {
    setLoading(true);
    setMatches([]);
    setMatchingStep(0);
    
    const steps = ["Analyzing your skills...", "Scanning student pool...", "Calculating synergy...", "Finalizing matches..."];
    for (let i = 0; i < steps.length; i++) {
      setMatchingStep(i);
      await new Promise(r => setTimeout(r, 1000));
    }

    const pool = otherUsers.length > 0 ? otherUsers : [];
    const aiMatches = await getIntelligentMatches(user, pool);
    setMatches(aiMatches);
    setLoading(false);
  };

  const handleSendProposal = async (matchedUser: User) => {
    if (!user.skillsOffered[0] || !matchedUser.skillsOffered[0]) return;
    setProposingTo(matchedUser.id);
    try {
      await createSwap({
        targetId: matchedUser.id,
        skillOffered: user.skillsOffered[0],
        skillWanted: matchedUser.skillsOffered[0],
        message: `Hey ${matchedUser.name}! Our AI matched us — I'd love to swap skills!`,
      });
      setToast(`Proposal sent to ${matchedUser.name}! 🎉`);
    } catch (err: any) {
      setToast(err.message || 'Failed to send proposal.');
    } finally {
      setProposingTo(null);
      setTimeout(() => setToast(''), 3000);
    }
  };

  return (
    <div className="space-y-12 pb-12">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow-2xl font-semibold text-sm animate-in slide-in-from-right">
          {toast}
        </div>
      )}

      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h2 className="text-4xl font-black text-slate-800 dark:text-white tracking-tight leading-tight">
          Find Your Perfect <span className="gradient-text">Skill Partner</span>
        </h2>
        <p className="text-slate-500 text-lg">
          Our AI analyzes your expertise and learning goals to suggest the most mutually beneficial swaps in the community.
        </p>
        {otherUsers.length === 0 && !loading && (
          <p className="text-sm text-amber-500 font-semibold">⚠️ No other users registered yet. Invite friends to get matches!</p>
        )}
        <button 
          onClick={startMagicMatch}
          disabled={loading || otherUsers.length === 0}
          className="mt-6 gradient-bg text-white px-10 py-4 rounded-full font-black text-lg shadow-2xl shadow-indigo-200 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center mx-auto"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {["Analyzing...", "Scanning...", "Synergy...", "Finalizing..."][matchingStep]}
            </>
          ) : (
            <>
              <span className="mr-2">🪄</span> Start Magic Match
            </>
          )}
        </button>
      </div>

      {loading && (
        <div className="flex flex-col items-center space-y-6 py-10">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">🧠</span>
            </div>
          </div>
          <p className="text-indigo-600 font-bold animate-pulse">Gemini AI is crafting your matches...</p>
        </div>
      )}

      {!loading && matches.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in zoom-in-95 duration-500">
          {matches.map((match: any, idx: number) => {
            const matchedUser = otherUsers.find(u => u.id === match.targetUserId);
            if (!matchedUser) return null;

            return (
              <div key={idx} className="glass-card rounded-[2.5rem] p-8 relative group">
                {/* Match Score Badge */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-white shadow-xl rounded-full flex flex-col items-center justify-center border-4 border-indigo-50">
                   <span className="text-xs font-black text-indigo-600 leading-none">{match.matchScore}%</span>
                   <span className="text-[8px] text-slate-400 font-bold uppercase">Match</span>
                </div>

                <div className="flex flex-col items-center text-center space-y-4 mb-8">
                  <img src={matchedUser.avatar} className="w-24 h-24 rounded-[2rem] shadow-xl shadow-indigo-100" alt={matchedUser.name} />
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">{matchedUser.name}</h3>
                    <p className="text-sm text-slate-400 font-medium">Lv. {matchedUser.level} Mentor</p>
                  </div>
                </div>

                <div className="space-y-4 bg-slate-50/50 dark:bg-slate-800/50 p-6 rounded-3xl mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-indigo-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">Expertise</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold">{matchedUser.skillsOffered[0]?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">Learning Need</p>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-semibold">{matchedUser.skillsWanted[0]?.name}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                   <p className="text-xs text-slate-500 italic leading-relaxed">
                     &quot;{match.reason}&quot;
                   </p>
                </div>

                <button 
                  onClick={() => handleSendProposal(matchedUser)}
                  disabled={proposingTo === matchedUser.id}
                  className="w-full bg-white dark:bg-slate-700 border-2 border-slate-100 dark:border-slate-600 text-slate-800 dark:text-white py-4 rounded-[1.5rem] font-black hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm disabled:opacity-60"
                >
                  {proposingTo === matchedUser.id ? 'Sending...' : 'Send Swap Proposal'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {!loading && matches.length === 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-[3rem] p-16 text-center border border-slate-100 dark:border-slate-700 max-w-3xl mx-auto">
          <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">✨</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Ready to find your match?</h3>
          <p className="text-slate-500 mb-8">Click the button above and let our intelligence do the heavy lifting.</p>
          <div className="flex justify-center space-x-2">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-2 h-2 rounded-full bg-indigo-200"></div>)}
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchSwap;
