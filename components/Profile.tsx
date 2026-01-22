
import React, { useState } from 'react';
import { useApp } from '../App';

const Profile: React.FC = () => {
  const { t, lang, setLang, theme, setTheme, user, setUser } = useApp();
  const [editingUser, setEditingUser] = useState(user!);

  const handleSave = () => {
    setUser(editingUser);
    alert(lang === 'ar' ? 'تم الحفظ بنجاح' : 'Saved successfully!');
  };

  return (
    <div className="space-y-6 pb-6">
      <div className="flex flex-col items-center py-6">
        <div className="relative">
          <img 
            src={`https://picsum.photos/seed/${user?.name}/200/200`} 
            alt="Profile" 
            className="w-24 h-24 rounded-3xl object-cover border-4 border-white dark:border-slate-800 shadow-xl" 
          />
          <div className="absolute bottom-0 right-0 bg-blue-600 w-8 h-8 rounded-xl flex items-center justify-center text-white border-2 border-white dark:border-slate-800">
            <i className="fas fa-camera text-xs"></i>
          </div>
        </div>
        <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h2>
        <p className="text-slate-400 dark:text-slate-500 text-sm">{user?.email}</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 space-y-5 shadow-sm">
        <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">{lang === 'ar' ? 'البيانات الشخصية' : 'Personal Data'}</h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.age}</label>
            <input 
              type="number" 
              value={editingUser.age}
              onChange={(e) => setEditingUser({...editingUser, age: Number(e.target.value)})}
              className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 font-medium focus:ring-2 focus:ring-blue-500 transition-all outline-none" 
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.height}</label>
              <input 
                type="number" 
                value={editingUser.height}
                onChange={(e) => setEditingUser({...editingUser, height: Number(e.target.value)})}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 font-medium focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{t.weight}</label>
              <input 
                type="number" 
                value={editingUser.weight}
                onChange={(e) => setEditingUser({...editingUser, weight: Number(e.target.value)})}
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-800 dark:text-slate-100 font-medium focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
          </div>
        </div>

        <button 
          onClick={handleSave}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 active:scale-95 transition-all"
        >
          {t.save}
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 space-y-5 shadow-sm">
        <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">{t.settings}</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-900 rounded-xl flex items-center justify-center text-slate-500">
                <i className="fas fa-globe"></i>
              </div>
              <span className="text-slate-700 dark:text-slate-200 font-medium">{t.language}</span>
            </div>
            <select 
              value={lang}
              onChange={(e) => setLang(e.target.value as any)}
              className="bg-slate-50 dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 outline-none"
            >
              <option value="en">{t.english}</option>
              <option value="ar">{t.arabic}</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-900 rounded-xl flex items-center justify-center text-slate-500">
                <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i>
              </div>
              <span className="text-slate-700 dark:text-slate-200 font-medium">{t.theme}</span>
            </div>
            <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
              <button 
                onClick={() => setTheme('light')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${theme === 'light' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                {t.light}
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${theme === 'dark' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-400'}`}
              >
                {t.dark}
              </button>
            </div>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setUser(null)}
        className="w-full flex items-center justify-center text-red-500 font-bold p-4 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-2xl transition-all"
      >
        <i className="fas fa-right-from-bracket mr-2 ml-2"></i>
        {t.logout}
      </button>
    </div>
  );
};

export default Profile;
