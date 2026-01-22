
import React from 'react';
import { useApp } from '../App';

const GymAssistant: React.FC = () => {
  const { t, lang, user } = useApp();

  const plans = [
    {
      id: 'fat_loss',
      title: t.fatLoss,
      icon: 'fa-fire',
      color: 'bg-orange-600',
      focus: lang === 'ar' ? 'تمارين الكارديو والعجز الحراري' : 'HIIT & Caloric Deficit',
      exercises: lang === 'ar' ? ['الجري لمدة 30 دقيقة', 'تمارين البيربي', 'ركوب الدراجة'] : ['30min Running', 'Burpees', 'Cycling']
    },
    {
      id: 'muscle_gain',
      title: t.muscleGain,
      icon: 'fa-hand-fist',
      color: 'bg-indigo-600',
      focus: lang === 'ar' ? 'تمارين المقاومة والبروتين العالي' : 'Hypertrophy & High Protein',
      exercises: lang === 'ar' ? ['تمارين الصدر', 'القرفصاء (سكوات)', 'الرفعة المميتة'] : ['Bench Press', 'Squats', 'Deadlifts']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-5 rounded-2xl text-white shadow-lg">
        <h2 className="text-xl font-bold flex items-center mb-1">
          <i className="fas fa-dumbbell mr-2 ml-2"></i>
          {t.gymAssistant}
        </h2>
        <p className="text-indigo-100 text-sm opacity-90">
          {lang === 'ar' ? `خطة مخصصة لوزنك (${user?.weight} كجم) وهدفك.` : `Personalized plan for your weight (${user?.weight}kg) and goal.`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {plans.map(plan => (
          <div key={plan.id} className="relative overflow-hidden bg-white border border-slate-100 rounded-2xl p-6 shadow-sm group">
            <div className={`absolute top-0 right-0 w-24 h-24 ${plan.color} opacity-5 -mr-8 -mt-8 rounded-full group-hover:scale-150 transition-transform duration-500`}></div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {plan.focus}
                </span>
                <h3 className="text-xl font-bold text-slate-800">{plan.title}</h3>
              </div>
              <div className={`w-12 h-12 ${plan.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                <i className={`fas ${plan.icon}`}></i>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {plan.exercises.map((ex, idx) => (
                <div key={idx} className="flex items-center p-3 bg-slate-50 rounded-xl">
                  <div className="w-6 h-6 rounded-full bg-white text-slate-400 text-[10px] flex items-center justify-center font-bold mr-3 ml-3 border border-slate-100">
                    {idx + 1}
                  </div>
                  <span className="text-sm text-slate-600 font-medium">{ex}</span>
                </div>
              ))}
            </div>
            <button className={`w-full mt-6 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
              plan.id === 'fat_loss' ? 'border-orange-100 text-orange-600 hover:bg-orange-50' : 'border-indigo-100 text-indigo-600 hover:bg-indigo-50'
            }`}>
              {lang === 'ar' ? 'ابدأ التمرين الآن' : 'Start Workout Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GymAssistant;
