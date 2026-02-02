
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in slide-in-from-bottom-8 duration-700">
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 dark:border-white/5 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
           <button className="bg-slate-50 dark:bg-white/5 p-3 rounded-2xl hover:bg-indigo-50 dark:hover:bg-brandLime/10 transition-colors group">
             <svg className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-brandLime" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
             </svg>
           </button>
        </div>
        
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          <div className="relative">
            {/* Standardized 'Normal' circular photo */}
            <img 
              src={user.avatar} 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white dark:border-slate-800 shadow-lg" 
              alt={user.name} 
            />
            <div className="absolute bottom-1 right-1 bg-indigo-600 dark:bg-brandLime text-white dark:text-black w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-white dark:border-slate-900 shadow-md">
              {user.level}
            </div>
          </div>
          
          <div className="text-center md:text-left pt-2">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">{user.name}</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium mb-4">Computer Science Major • Senior Student</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {user.badges.map((badge, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-indigo-50 dark:bg-white/5 text-indigo-600 dark:text-brandLime rounded-full text-xs font-bold border border-indigo-100 dark:border-white/10">{badge}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-50 dark:border-white/5">
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.rating}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.swapsCompleted}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Swaps</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.points}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Skill points</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">Top 5%</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Community Rank</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills Section */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-white/5 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
              <span className="mr-2 text-indigo-600 dark:text-brandLime">🎓</span> Skills I Teach
            </h3>
            <div className="space-y-4">
              {user.skillsOffered.map(skill => (
                <div key={skill.id} className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{skill.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{skill.level}</p>
                  </div>
                  <span className="text-indigo-600 dark:text-brandLime">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.846l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.846l-7-3z" /><path d="M4.394 15.022a.999.999 0 010-1.846l3.426-1.468 1.446 1.446a2 2 0 002.828 0l1.446-1.446 3.426 1.468a.999.999 0 010 1.846l-7 3a1 1 0 01-.788 0l-7-3z" /></svg>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-white/5 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center">
              <span className="mr-2 text-purple-600 dark:text-purple-400">🎯</span> I Want to Learn
            </h3>
            <div className="space-y-4">
              {user.skillsWanted.map(skill => (
                <div key={skill.id} className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{skill.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{skill.level}</p>
                  </div>
                  <span className="text-purple-600 dark:text-purple-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews/Portfolio - No images for reviewers */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-white/5 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Recent Reviews</h3>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-3 pb-6 border-b border-slate-50 dark:border-white/5 last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/10 flex items-center justify-center">
                       <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-white">Student {i}</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map(s => <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  &quot;{i === 1 ? `Max is an incredible React mentor. The way he explains hooks made everything finally click!` : i === 2 ? 'Super helpful and patient. Highly recommend swapping for his dev skills.' : 'Clear communication and very knowledgeable.'}&quot;
                </p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">React Basics Swap • {i * 2} days ago</p>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 text-indigo-600 dark:text-brandLime text-sm font-bold hover:underline">Read All 24 Reviews</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
