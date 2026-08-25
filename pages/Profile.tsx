
import React, { useState } from 'react';
import { User, Skill } from '../types';
import { CATEGORIES } from '../constants';
import { updateUser } from '../services/api';

interface ProfileProps {
  user: User;
  onUserUpdate?: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onUserUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Edit form states
  const [name, setName] = useState(user.name);
  const [avatar, setAvatar] = useState(user.avatar);
  const [skillsOffered, setSkillsOffered] = useState<Skill[]>(user.skillsOffered || []);
  const [skillsWanted, setSkillsWanted] = useState<Skill[]>(user.skillsWanted || []);

  // Temporary skill input states
  const [newOfferName, setNewOfferName] = useState('');
  const [newOfferCategory, setNewOfferCategory] = useState<any>('Coding');
  const [newOfferLevel, setNewOfferLevel] = useState<any>('Intermediate');

  const [newWantName, setNewWantName] = useState('');
  const [newWantCategory, setNewWantCategory] = useState<any>('Design');
  const [newWantLevel, setNewWantLevel] = useState<any>('Beginner');

  const [toast, setToast] = useState('');

  const handleAddSkillOffered = () => {
    if (!newOfferName.trim()) return;
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: newOfferName.trim(),
      category: newOfferCategory,
      level: newOfferLevel,
    };
    setSkillsOffered(prev => [...prev, newSkill]);
    setNewOfferName('');
  };

  const handleRemoveSkillOffered = (id: string) => {
    setSkillsOffered(prev => prev.filter(s => s.id !== id));
  };

  const handleAddSkillWanted = () => {
    if (!newWantName.trim()) return;
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: newWantName.trim(),
      category: newWantCategory,
      level: newWantLevel,
    };
    setSkillsWanted(prev => [...prev, newSkill]);
    setNewWantName('');
  };

  const handleRemoveSkillWanted = (id: string) => {
    setSkillsWanted(prev => prev.filter(s => s.id !== id));
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updated = await updateUser(user.id, {
        name,
        avatar,
        skillsOffered,
        skillsWanted,
      });

      const normalized = { ...updated, id: updated._id || updated.id };
      if (onUserUpdate) onUserUpdate(normalized);

      setToast('Profile updated successfully! 🎉');
      setIsEditing(false);
    } catch (err: any) {
      setToast(err.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
      setTimeout(() => setToast(''), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-in slide-in-from-bottom-8 duration-700 relative">
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow-2xl font-semibold text-sm animate-in slide-in-from-right">
          {toast}
        </div>
      )}

      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8">
          <button 
            onClick={() => setIsEditing(true)}
            className="bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-brandLime px-4 py-2.5 rounded-2xl text-xs font-bold hover:scale-105 transition-all flex items-center space-x-2 border border-indigo-100 dark:border-slate-700 shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            <span>Edit Profile</span>
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
          <div className="relative">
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
              {(user.badges || ['Newcomer']).map((badge, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-brandLime rounded-full text-xs font-bold border border-indigo-100 dark:border-slate-700">{badge}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-slate-50 dark:border-slate-800">
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.rating || 5.0}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.swapsCompleted || 0}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Swaps</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-slate-800 dark:text-white">{user.points || 0}</p>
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
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center justify-between">
              <span className="flex items-center"><span className="mr-2 text-indigo-600 dark:text-brandLime">🎓</span> Skills I Teach</span>
              <button onClick={() => setIsEditing(true)} className="text-xs text-indigo-600 dark:text-brandLime hover:underline">+ Add</button>
            </h3>
            <div className="space-y-4">
              {(!user.skillsOffered || user.skillsOffered.length === 0) && (
                <p className="text-sm text-slate-400 italic">No skills listed yet. Click Edit Profile to add skills you teach!</p>
              )}
              {user.skillsOffered?.map(skill => (
                <div key={skill.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-center justify-between border border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{skill.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{skill.category} • {skill.level}</p>
                  </div>
                  <span className="text-indigo-600 dark:text-brandLime">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.846l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.846l-7-3z" /><path d="M4.394 15.022a.999.999 0 010-1.846l3.426-1.468 1.446 1.446a2 2 0 002.828 0l1.446-1.446 3.426 1.468a.999.999 0 010 1.846l-7 3a1 1 0 01-.788 0l-7-3z" /></svg>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center justify-between">
              <span className="flex items-center"><span className="mr-2 text-purple-600 dark:text-purple-400">🎯</span> I Want to Learn</span>
              <button onClick={() => setIsEditing(true)} className="text-xs text-purple-600 dark:text-purple-400 hover:underline">+ Add</button>
            </h3>
            <div className="space-y-4">
              {(!user.skillsWanted || user.skillsWanted.length === 0) && (
                <p className="text-sm text-slate-400 italic">No skills listed yet. Click Edit Profile to add skills you want to learn!</p>
              )}
              {user.skillsWanted?.map(skill => (
                <div key={skill.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl flex items-center justify-between border border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-white">{skill.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{skill.category} • {skill.level}</p>
                  </div>
                  <span className="text-purple-600 dark:text-purple-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Recent Reviews</h3>
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="space-y-3 pb-6 border-b border-slate-50 dark:border-slate-800 last:border-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                       <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                    </div>
                    <span className="text-sm font-bold text-slate-800 dark:text-white">Student {i}</span>
                  </div>
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map(s => <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic leading-relaxed">
                  &quot;{i === 1 ? `${user.name} is an incredible mentor! Explains concepts very clearly.` : i === 2 ? 'Super helpful and patient. Great skill exchange.' : 'Awesome collaboration and great teacher.'}&quot;
                </p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Skill Swap • {i * 2} days ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-2xl w-full shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="text-2xl font-black text-slate-800 dark:text-white">Edit Your Profile</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white font-bold text-xl">✕</button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Avatar Image URL</label>
                  <input
                    type="text"
                    value={avatar}
                    onChange={e => setAvatar(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Skills I Teach Section */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-slate-800 dark:text-white flex items-center">🎓 Skills I Teach</h4>
                <div className="flex flex-wrap gap-2 mb-2">
                  {skillsOffered.map(s => (
                    <span key={s.id} className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-brandLime rounded-xl text-xs font-bold flex items-center space-x-2">
                      <span>{s.name} ({s.level})</span>
                      <button type="button" onClick={() => handleRemoveSkillOffered(s.id)} className="hover:text-red-500 font-bold ml-1">✕</button>
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Skill name (e.g. Python)"
                    value={newOfferName}
                    onChange={e => setNewOfferName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white"
                  />
                  <select
                    value={newOfferCategory}
                    onChange={e => setNewOfferCategory(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <select
                      value={newOfferLevel}
                      onChange={e => setNewOfferLevel(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white flex-1"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddSkillOffered}
                      className="bg-indigo-600 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-indigo-700"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Skills I Want to Learn Section */}
              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="font-bold text-slate-800 dark:text-white flex items-center">🎯 Skills I Want to Learn</h4>
                <div className="flex flex-wrap gap-2 mb-2">
                  {skillsWanted.map(s => (
                    <span key={s.id} className="px-3 py-1.5 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl text-xs font-bold flex items-center space-x-2">
                      <span>{s.name} ({s.level})</span>
                      <button type="button" onClick={() => handleRemoveSkillWanted(s.id)} className="hover:text-red-500 font-bold ml-1">✕</button>
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Skill name (e.g. Figma)"
                    value={newWantName}
                    onChange={e => setNewWantName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white"
                  />
                  <select
                    value={newWantCategory}
                    onChange={e => setNewWantCategory(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white"
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <select
                      value={newWantLevel}
                      onChange={e => setNewWantLevel(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white flex-1"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddSkillWanted}
                      className="bg-purple-600 text-white px-3 py-2 rounded-xl text-xs font-bold hover:bg-purple-700"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-3 rounded-2xl font-bold text-sm hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 gradient-bg text-white py-3 rounded-2xl font-bold text-sm shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
