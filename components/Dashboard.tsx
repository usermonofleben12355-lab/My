
import React, { useState } from 'react';
import { useApp } from '../App';

const Dashboard: React.FC = () => {
  const { t, lang, user, setUser } = useApp();
  const [addingWater, setAddingWater] = useState(false);

  if (!user) return null;

  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);
  const bmiCategory = Number(bmi) < 18.5 ? 'Underweight' : Number(bmi) < 25 ? 'Normal' : 'Overweight';

  const handleAddWater = () => {
    setAddingWater(true);
    setTimeout(() => {
      const today = new Date().toISOString().split('T')[0];
      const newHistory = [...user.history];
      const todayIndex = newHistory.findIndex(h => h.date === today);
      
      if (todayIndex >= 0) {
        newHistory[todayIndex].water += 250;
      } else {
        newHistory.push({ date: today, weight: user.weight, steps: 0, water: 250 });
      }
      
      setUser({ ...user, history: newHistory });
      setAddingWater(false);
    }, 400);
  };

  const todayData = user.history.find(h => h.date === new Date().toISOString().split('T')[0]) || { water: 0, steps: 0 };
  const waterProgress = Math.min((todayData.water / user.waterGoal) * 100, 100);

  return (
    <div className="space-y-6 pb-6 animate-in fade-in duration-500">
      {/* Greeting Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? `مرحباً، ${user.name.split(' ')[0]}` : `Hello, ${user.name.split(' ')[0]}`}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {lang === 'ar' ? 'إليك ملخص صحتك لليوم' : "Here's your health summary for today"}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{t.healthScore}</div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">84<span className="text-sm text-slate-400">/100</span></div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full -mr-6 -mt-6 group-hover:scale-110 transition-transform"></div>
          <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center text-blue-600 mb-3">
            <i className="fas fa-shoe-prints"></i>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{todayData.steps.toLocaleString()}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{t.steps}</div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-blue-600 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${Math.min((todayData.steps / user.stepsGoal) * 100, 100)}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden group">
          <button 
            onClick={handleAddWater}
            disabled={addingWater}
            className="absolute top-4 right-4 w-8 h-8 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs active:scale-90 transition-transform disabled:opacity-50"
          >
            <i className={`fas ${addingWater ? 'fa-spinner fa-spin' : 'fa-plus'}`}></i>
          </button>
          <div className="w-10 h-10 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl flex items-center justify-center text-cyan-600 mb-3">
            <i className="fas fa-tint"></i>
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{todayData.water} <span className="text-xs text-slate-400">ml</span></div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">{t.water}</div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-cyan-500 h-full rounded-full transition-all duration-1000" 
              style={{ width: `${waterProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* BMI Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl text-white shadow-xl shadow-blue-200 dark:shadow-none relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="flex justify-between items-center">
          <div>
            <div className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">{t.bmi}</div>
            <div className="text-3xl font-black">{bmi}</div>
            <div className="mt-1 bg-white/20 inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              {bmiCategory}
            </div>
          </div>
          <div className="w-20 h-20 border-4 border-white/20 rounded-full flex items-center justify-center">
            <i className="fas fa-weight-scale text-3xl"></i>
          </div>
        </div>
      </div>

      {/* Weight History Visualizer (Simple SVG Chart) */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center">
          <i className="fas fa-chart-line mr-2 ml-2 text-blue-600"></i>
          {t.weightHistory}
        </h3>
        <div className="h-32 w-full flex items-end justify-between space-x-1">
          {user.history.slice(-7).map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center group">
              <div 
                className="w-full bg-blue-100 dark:bg-blue-900/30 rounded-t-lg transition-all duration-500 hover:bg-blue-600 cursor-help relative"
                style={{ height: `${(day.weight / 150) * 100}%` }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[8px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {day.weight}kg
                </div>
              </div>
              <div className="text-[8px] text-slate-400 mt-2 font-bold uppercase">
                {new Date(day.date).toLocaleDateString(lang, { weekday: 'short' })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Access AI Section */}
      <div className="flex space-x-4 rtl:space-x-reverse overflow-x-auto pb-2 scrollbar-hide">
        <div className="flex-shrink-0 w-36 p-4 bg-red-50 dark:bg-red-900/10 rounded-3xl border border-red-100 dark:border-red-900/30 flex flex-col items-center text-center">
           <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white mb-2 shadow-lg shadow-red-200 dark:shadow-none">
            <i className="fas fa-user-md text-sm"></i>
           </div>
           <div className="text-xs font-bold text-red-900 dark:text-red-100">{t.aiDoctor}</div>
           <div className="text-[10px] text-red-600 dark:text-red-400 mt-1">24/7 Verified</div>
        </div>
        <div className="flex-shrink-0 w-36 p-4 bg-orange-50 dark:bg-orange-900/10 rounded-3xl border border-orange-100 dark:border-orange-900/30 flex flex-col items-center text-center">
           <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white mb-2 shadow-lg shadow-orange-200 dark:shadow-none">
            <i className="fas fa-running text-sm"></i>
           </div>
           <div className="text-xs font-bold text-orange-900 dark:text-orange-100">{t.aiCoach}</div>
           <div className="text-[10px] text-orange-600 dark:text-orange-400 mt-1">Active Now</div>
        </div>
        <div className="flex-shrink-0 w-36 p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-3xl border border-emerald-100 dark:border-emerald-900/30 flex flex-col items-center text-center">
           <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white mb-2 shadow-lg shadow-emerald-200 dark:shadow-none">
            <i className="fas fa-apple-whole text-sm"></i>
           </div>
           <div className="text-xs font-bold text-emerald-900 dark:text-emerald-100">{t.dietNeeds}</div>
           <div className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">Guided</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
