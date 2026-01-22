
import React, { useState } from 'react';
import { useApp } from '../App';

const Onboarding: React.FC = () => {
  const { t, lang, user, setUser } = useApp();
  const [data, setData] = useState({
    height: user?.height || 170,
    weight: user?.weight || 70,
    age: user?.age || 25,
    goal: user?.goal || 'maintenance'
  });

  const handleFinish = () => {
    if (user) {
      setUser({
        ...user,
        ...data,
        onboardingComplete: true
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white p-6">
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full space-y-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-3xl mx-auto mb-4">
            <i className="fas fa-user-edit"></i>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">{t.onboardingTitle}</h1>
          <p className="text-slate-500 text-sm mt-2">{t.onboardingDesc}</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.age}</label>
            <input 
              type="number" 
              value={data.age}
              onChange={(e) => setData({...data, age: Number(e.target.value)})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.height}</label>
              <input 
                type="number" 
                value={data.height}
                onChange={(e) => setData({...data, height: Number(e.target.value)})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.weight}</label>
              <input 
                type="number" 
                value={data.weight}
                onChange={(e) => setData({...data, weight: Number(e.target.value)})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {lang === 'ar' ? 'الهدف الصحي' : 'Health Goal'}
            </label>
            <select 
              value={data.goal}
              onChange={(e) => setData({...data, goal: e.target.value as any})}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 font-medium focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
            >
              <option value="fat_loss">{t.fatLoss}</option>
              <option value="muscle_gain">{t.muscleGain}</option>
              <option value="maintenance">{lang === 'ar' ? 'المحافظة على الوزن' : 'Maintenance'}</option>
            </select>
          </div>
        </div>

        <button 
          onClick={handleFinish}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
        >
          {t.save}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
