
import React from 'react';
import { useApp } from '../App';

const FootballSection: React.FC = () => {
  const { t, lang } = useApp();

  const drills = [
    {
      title: t.dribbling,
      level: lang === 'ar' ? 'متوسط' : 'Intermediate',
      duration: '15 min',
      icon: 'fa-shuffle',
      desc: lang === 'ar' ? 'تحسين التحكم بالكرة في المساحات الضيقة.' : 'Improve close control in tight spaces.'
    },
    {
      title: t.shooting,
      level: lang === 'ar' ? 'متقدم' : 'Advanced',
      duration: '20 min',
      icon: 'fa-bullseye',
      desc: lang === 'ar' ? 'تمارين دقة التسديد والقوة.' : 'Focus on accuracy and power striking.'
    },
    {
      title: t.stamina,
      level: lang === 'ar' ? 'مبتدئ' : 'Beginner',
      duration: '30 min',
      icon: 'fa-bolt',
      desc: lang === 'ar' ? 'بناء قدرة التحمل للجري طوال المباراة.' : 'Building cardio for full match performance.'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-5 rounded-2xl text-white shadow-lg">
        <h2 className="text-xl font-bold flex items-center mb-1">
          <i className="fas fa-futbol mr-2 ml-2 text-green-400"></i>
          {t.footballExercises}
        </h2>
        <p className="text-slate-400 text-sm opacity-90">
          {lang === 'ar' ? 'تمارين احترافية لتحسين مهاراتك في الملعب.' : 'Professional drills to level up your field performance.'}
        </p>
      </div>

      <div className="space-y-4">
        {drills.map((drill, i) => (
          <div key={i} className="flex items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-green-100 transition-colors">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 text-2xl flex-shrink-0">
              <i className={`fas ${drill.icon}`}></i>
            </div>
            <div className="mx-4 flex-1">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold text-slate-800">{drill.title}</h3>
                <span className="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-bold">{drill.duration}</span>
              </div>
              <p className="text-xs text-slate-500 mb-2">{drill.desc}</p>
              <div className="flex items-center space-x-1 rtl:space-x-reverse">
                <div className={`w-2 h-2 rounded-full ${drill.level.includes('Beg') || drill.level.includes('مب') ? 'bg-green-500' : drill.level.includes('Int') || drill.level.includes('مت') ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">{drill.level}</span>
              </div>
            </div>
            <button className="text-slate-300 hover:text-green-500 transition-colors">
              <i className={`fas ${lang === 'ar' ? 'fa-chevron-left' : 'fa-chevron-right'}`}></i>
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 bg-green-600 rounded-2xl text-white shadow-lg flex items-center justify-between">
        <div>
          <h4 className="font-bold">{lang === 'ar' ? 'تحدي الأسبوع' : 'Weekly Challenge'}</h4>
          <p className="text-xs text-green-100">{lang === 'ar' ? '50 تسديدة على المرمى' : '50 Precision Shots'}</p>
        </div>
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center border-2 border-green-400">
          <i className="fas fa-trophy"></i>
        </div>
      </div>
    </div>
  );
};

export default FootballSection;
