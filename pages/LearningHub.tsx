
import React from 'react';
import { User } from '../types';

interface LearningHubProps {
  user: User;
}

const LearningHub: React.FC<LearningHubProps> = ({ user }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Learning Hub</h2>
          <p className="text-slate-500">Manage your active sessions and track your progress.</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center">
            <div className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></div>
            <span className="text-sm font-bold text-slate-700">Level {user.level} Scholar</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Courses/Swaps */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Currently Learning</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'UI/UX Advanced Prototyping', mentor: 'Sarah Chen', progress: 75, next: 'Tomorrow, 2:00 PM' },
              { name: 'Spanish Conversation B2', mentor: 'Marcus Bell', progress: 30, next: 'Fri, 4:30 PM' }
            ].map((course, idx) => (
              <div key={idx} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-indigo-50 p-2 rounded-xl">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full uppercase tracking-tighter">In Progress</span>
                </div>
                <h4 className="font-bold text-slate-800 mb-1">{course.name}</h4>
                <p className="text-xs text-slate-500 mb-6">Mentor: {course.mentor}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${course.progress}%` }}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="text-[10px]">
                    <p className="text-slate-400 font-bold uppercase">Next Session</p>
                    <p className="text-slate-700 font-bold">{course.next}</p>
                  </div>
                  <button className="text-indigo-600 text-xs font-bold hover:underline">Launch Portal</button>
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold text-slate-800 mt-12">Recent Assignments</h3>
          <div className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
            <div className="divide-y divide-slate-50">
              {[
                { title: 'Responsive Dashboard Prototype', skill: 'Design', status: 'Pending', due: '2 days left' },
                { title: 'Functional Components Lab', skill: 'React', status: 'Completed', due: 'Done' },
                { title: 'Weekly Vocabulary Quiz', skill: 'Spanish', status: 'Pending', due: 'Tomorrow' },
              ].map((task, idx) => (
                <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${task.status === 'Completed' ? 'bg-green-50 text-green-500' : 'bg-amber-50 text-amber-500'}`}>
                      {task.status === 'Completed' ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{task.title}</p>
                      <p className="text-[10px] text-slate-500 uppercase font-semibold">{task.skill}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold ${task.status === 'Completed' ? 'text-green-600' : 'text-slate-700'}`}>{task.due}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{task.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Activity */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Learning Goals</h3>
            <div className="space-y-6">
               {[
                 { goal: 'Master Figma Auto Layout', progress: 85 },
                 { goal: 'Understand React Hooks', progress: 60 },
                 { goal: 'Build a Portfolio Site', progress: 20 },
               ].map((goal, idx) => (
                 <div key={idx}>
                   <div className="flex justify-between mb-2">
                     <span className="text-sm font-semibold text-slate-700">{goal.goal}</span>
                     <span className="text-xs font-bold text-indigo-600">{goal.progress}%</span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div className="h-full bg-indigo-500" style={{ width: `${goal.progress}%` }}></div>
                   </div>
                 </div>
               ))}
            </div>
            <button className="w-full mt-8 py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm font-bold hover:border-indigo-300 hover:text-indigo-400 transition-all">
              + Add New Goal
            </button>
          </div>

          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-200">
             <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.846l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.846l-7-3z" /><path d="M4.394 15.022a.999.999 0 010-1.846l3.426-1.468 1.446 1.446a2 2 0 002.828 0l1.446-1.446 3.426 1.468a.999.999 0 010 1.846l-7 3a1 1 0 01-.788 0l-7-3z" /></svg>
                </div>
                <h3 className="font-bold">Next Milestone</h3>
             </div>
             <p className="text-indigo-100 text-sm mb-6">Complete 3 more sessions to earn the &quot;Scholar Elite&quot; badge and 500 XP!</p>
             <div className="flex items-center justify-center py-4 bg-white/10 rounded-2xl border border-white/20">
               <span className="text-3xl font-black">75%</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningHub;
