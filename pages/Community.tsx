
import React from 'react';

const Community: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Community Leaderboard</h2>
          <p className="text-slate-500 dark:text-slate-400">Recognizing our most active mentors and learners.</p>
        </div>
        <div className="flex bg-white dark:bg-slate-800 rounded-2xl p-1 border border-slate-200 dark:border-slate-700 shadow-sm">
          <button className="px-6 py-2 bg-indigo-600 dark:bg-indigo-500 text-white rounded-xl text-sm font-bold">This Week</button>
          <button className="px-6 py-2 text-slate-500 dark:text-slate-400 rounded-xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-700">All Time</button>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="flex flex-col md:flex-row items-end justify-center gap-6 md:gap-12 py-12">
        {/* 2nd Place */}
        <div className="order-2 md:order-1 flex flex-col items-center">
          <div className="relative mb-4">
            <img src="https://picsum.photos/id/101/150" className="w-24 h-24 md:w-32 md:h-32 rounded-3xl border-4 border-slate-200 dark:border-slate-700" alt="2nd" />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-slate-300 dark:bg-slate-600 rounded-full flex items-center justify-center text-white font-black text-xl border-4 border-white dark:border-slate-900">2</span>
          </div>
          <p className="font-bold text-slate-800 dark:text-white">Sarah Jenkins</p>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase">Design Master</p>
          <p className="mt-2 text-2xl font-black text-slate-400 dark:text-slate-400">2,450 XP</p>
        </div>

        {/* 1st Place */}
        <div className="order-1 md:order-2 flex flex-col items-center">
          <div className="relative mb-6">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-4xl animate-bounce">👑</div>
            <img src="https://picsum.photos/id/102/150" className="w-32 h-32 md:w-44 md:h-44 rounded-[2.5rem] border-4 border-amber-400 ring-8 ring-amber-50 dark:ring-amber-400/10" alt="1st" />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center text-white font-black text-2xl border-4 border-white dark:border-slate-900">1</span>
          </div>
          <p className="text-xl font-black text-slate-800 dark:text-white">James Wilson</p>
          <p className="text-sm text-indigo-600 dark:text-indigo-400 font-bold uppercase">Code Architect</p>
          <p className="mt-2 text-3xl font-black gradient-text">3,890 XP</p>
        </div>

        {/* 3rd Place */}
        <div className="order-3 flex flex-col items-center">
          <div className="relative mb-4">
            <img src="https://picsum.photos/id/103/150" className="w-24 h-24 md:w-32 md:h-32 rounded-3xl border-4 border-amber-700/20" alt="3rd" />
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-amber-700 rounded-full flex items-center justify-center text-white font-black text-xl border-4 border-white dark:border-slate-900">3</span>
          </div>
          <p className="font-bold text-slate-800 dark:text-white">Maria Garcia</p>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase">Polyglot</p>
          <p className="mt-2 text-2xl font-black text-amber-700/40">1,920 XP</p>
        </div>
      </div>

      {/* List Table */}
      <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Rank & Student</span>
          <div className="flex space-x-12">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Stats</span>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest w-20 text-right">Points</span>
          </div>
        </div>
        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {[4, 5, 6, 7, 8, 9, 10].map((rank) => (
            <div key={rank} className="p-4 px-6 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-bold text-slate-400 dark:text-slate-500 w-4">{rank}</span>
                <img src={`https://picsum.photos/seed/rank${rank}/100`} className="w-10 h-10 rounded-xl" alt="Student" />
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-white">Student Name</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Major: Computer Science</p>
                </div>
              </div>
              <div className="flex items-center space-x-12">
                <div className="flex space-x-4">
                  <div className="text-center">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">12</p>
                    <p className="text-[8px] text-slate-400 uppercase font-bold">Swaps</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-bold text-slate-800 dark:text-white">4.9</p>
                    <p className="text-[8px] text-slate-400 uppercase font-bold">Rating</p>
                  </div>
                </div>
                <p className="text-sm font-black text-slate-700 dark:text-white w-20 text-right">{(11-rank)*150} XP</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
