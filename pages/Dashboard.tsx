
import React, { useEffect, useState } from 'react';
import { User, AppView } from '../types';
import { getSkillRecommendation } from '../services/gemini';

interface DashboardProps {
  user: User;
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      const recs = await getSkillRecommendation(user);
      setRecommendations(recs);
      setLoading(false);
    };
    fetchRecs();
  }, [user]);

  const stats = [
    { label: 'Active Swaps', value: '3', color: 'blue' },
    { label: 'Hours Learned', value: '42', color: 'purple' },
    { label: 'Help Credits', value: '150', color: 'indigo' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Redesigned Hero based on reference image */}
      <section className="relative min-h-[500px] flex flex-col justify-center px-4 md:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 order-2 lg:order-1">
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Keep Learning <br />
              <span className="text-indigo-600 dark:text-brandLime">On Track</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button 
                onClick={() => setView(AppView.SWAP)}
                className="bg-indigo-600 dark:bg-brandLime text-white dark:text-black px-10 py-5 rounded-full font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-xl dark:shadow-brandLime/20"
              >
                Start Now
              </button>
              <div className="flex items-center space-x-3 py-2 px-4 rounded-full border border-slate-200 dark:border-white/10 bg-white/5 backdrop-blur-sm">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i + 100}/40`} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900" alt="" />
                  ))}
                </div>
                <div className="text-xs">
                  <p className="font-bold text-slate-800 dark:text-white">1.2K+</p>
                  <p className="text-slate-500 dark:text-slate-400">Total Swaps</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative order-1 lg:order-2 flex justify-center">
            {/* The "Orb" visual */}
            <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] animate-float">
                <div className="absolute inset-0 bg-indigo-500/10 dark:bg-brandLime/10 blur-[100px] rounded-full"></div>
                <img 
                  src="https://images.unsplash.com/photo-1635776062127-d379bfcba9f8?auto=format&fit=crop&w=800&q=80" 
                  className="w-full h-full object-cover rounded-full shadow-2xl mix-blend-screen dark:mix-blend-normal opacity-80"
                  alt="SkillSwap Tech" 
                />
                {/* Floating Cards around orb like in the image */}
                <div className="absolute -bottom-10 -left-10 md:-bottom-20 md:-left-20 w-48 p-4 glass-card rounded-2xl hidden md:block">
                  <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center mb-3">
                    <span className="text-pink-600 text-xs">★</span>
                  </div>
                  <p className="text-xs font-black text-slate-800 dark:text-white mb-1">Essentials of Leadership</p>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">Learn the fundamentals of effective leadership and develop your managerial skills.</p>
                </div>
                
                <div className="absolute -top-10 -right-10 w-48 p-4 glass-card rounded-2xl hidden md:block">
                  <div className="w-8 h-8 rounded-lg bg-cyan-100 flex items-center justify-center mb-3">
                    <span className="text-cyan-600 text-xs">⌘</span>
                  </div>
                  <p className="text-xs font-black text-slate-800 dark:text-white mb-1">Strategic Planning</p>
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">Master the art of long-term planning and corporate strategy.</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-card p-8 rounded-3xl flex items-center space-x-6 hover:translate-y-[-4px] transition-all">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-${stat.color}-50 dark:bg-slate-800 text-${stat.color}-600 dark:text-brandLime`}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <p className="text-3xl font-black text-slate-800 dark:text-white leading-tight">{stat.value}</p>
              <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12">
        {/* Left Column: Ongoing & Recommendations */}
        <div className="lg:col-span-2 space-y-12">
          {/* Ongoing Swaps */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">Ongoing Swaps</h3>
              <button onClick={() => setView(AppView.LEARNING_HUB)} className="text-sm text-indigo-600 dark:text-brandLime font-black hover:underline tracking-tight">VIEW ALL</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="glass-card p-6 rounded-3xl flex items-center justify-between group cursor-pointer hover:border-indigo-400 dark:hover:border-brandLime transition-colors">
                  <div className="flex items-center space-x-4">
                    <img src={`https://picsum.photos/seed/${i+10}/100`} className="w-14 h-14 rounded-2xl object-cover" alt="Mentor" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white">{i === 1 ? 'Digital Marketing' : 'Spanish B2'}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{i === 1 ? 'Sarah Chen' : 'Marcus Bell'}</p>
                    </div>
                  </div>
                  <div className="p-2 bg-slate-50 dark:bg-white/5 text-slate-400 dark:text-white/20 group-hover:text-indigo-600 dark:group-hover:text-brandLime rounded-xl transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div>
             <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-6 flex items-center">
               <span className="mr-3 p-2 bg-indigo-50 dark:bg-white/5 rounded-xl">✨</span> Recommendations
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {loading ? (
                 [1,2,3,4].map(i => <div key={i} className="h-28 bg-slate-100 dark:bg-white/5 animate-pulse rounded-3xl"></div>)
               ) : (
                 recommendations.map((rec, idx) => (
                   <div key={idx} className="glass-card p-6 rounded-3xl hover:border-indigo-200 dark:hover:border-white/20 transition-all cursor-pointer flex items-center justify-between">
                     <div>
                       <span className="text-[10px] font-black text-indigo-500 dark:text-brandLime uppercase tracking-[0.2em] mb-1 block">Trending</span>
                       <p className="font-black text-slate-800 dark:text-white text-lg">{rec}</p>
                     </div>
                     <div className="w-10 h-10 rounded-full border border-slate-100 dark:border-white/10 flex items-center justify-center">
                       <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                       </svg>
                     </div>
                   </div>
                 ))
               )}
             </div>
          </div>
        </div>

        {/* Right Column: Mini Leaderboard */}
        <div className="space-y-12">
           <div className="glass-card p-8 rounded-[2.5rem]">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Top Mentors</h3>
                <div className="w-8 h-8 bg-amber-400/10 text-amber-500 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
             </div>
             <div className="space-y-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img src={`https://picsum.photos/seed/${i*5}/80`} className="w-12 h-12 rounded-2xl object-cover shadow-lg" alt="Mentor" />
                        <span className="absolute -top-2 -right-2 w-6 h-6 bg-slate-900 dark:bg-brandLime dark:text-black text-white border-2 border-white dark:border-slate-800 rounded-full flex items-center justify-center text-[10px] font-black">{i}</span>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-800 dark:text-white">Student {i}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{i === 1 ? 'Design' : i === 2 ? 'Coding' : 'Languages'}</p>
                      </div>
                    </div>
                    <p className="text-sm font-black text-indigo-600 dark:text-brandLime">{(4-i)*120} swp</p>
                  </div>
                ))}
             </div>
             <button onClick={() => setView(AppView.COMMUNITY)} className="w-full mt-10 py-4 text-xs font-black uppercase tracking-widest border border-slate-100 dark:border-white/5 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">See Leaderboard</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
