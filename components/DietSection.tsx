
import React from 'react';
import { useApp } from '../App';

const DietSection: React.FC = () => {
  const { t, lang } = useApp();

  const dietaryConditions = [
    {
      id: 'diabetes',
      title: t.diabetes,
      icon: 'fa-droplet',
      color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
      tips: lang === 'ar' ? [
        'اختر الكربوهيدرات المعقدة مثل الحبوب الكاملة.',
        'راقب حصص الطعام بعناية.',
        'تجنب السكريات المضافة والمشروبات الغازية.'
      ] : [
        'Choose complex carbs like whole grains.',
        'Monitor portion sizes carefully.',
        'Avoid added sugars and sodas.'
      ]
    },
    {
      id: 'blood_pressure',
      title: t.bloodPressure,
      icon: 'fa-heart-pulse',
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
      tips: lang === 'ar' ? [
        'قلل من استهلاك الصوديوم (الملح).',
        'زد من تناول البوتاسيوم (الموز والسبانخ).',
        'اتبع نظام DASH الغذائي.'
      ] : [
        'Reduce sodium (salt) intake.',
        'Increase potassium (bananas, spinach).',
        'Follow the DASH diet pattern.'
      ]
    },
    {
      id: 'heart',
      title: t.heartConditions,
      icon: 'fa-heart',
      color: 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400',
      tips: lang === 'ar' ? [
        'استهلك الدهون الصحية مثل زيت الزيتون.',
        'تناول السمك مرتين أسبوعياً.',
        'قلل من الدهون المشبعة والمتحولة.'
      ] : [
        'Consume healthy fats like olive oil.',
        'Eat fish twice a week.',
        'Limit saturated and trans fats.'
      ]
    }
  ];

  return (
    <div className="space-y-6 pb-4">
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-2xl text-white shadow-lg">
        <h2 className="text-xl font-bold flex items-center mb-1">
          <i className="fas fa-apple-whole mr-2 ml-2"></i>
          {t.dietNeeds}
        </h2>
        <p className="text-emerald-100 text-sm opacity-90">
          {lang === 'ar' ? 'نصائح غذائية مخصصة لظروفك الصحية.' : 'Custom nutrition tips for your specific health needs.'}
        </p>
      </div>

      <div className="space-y-4">
        {dietaryConditions.map(condition => (
          <div key={condition.id} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 ${condition.color} rounded-xl flex items-center justify-center text-xl mr-3 ml-3`}>
                <i className={`fas ${condition.icon}`}></i>
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">{condition.title}</h3>
            </div>
            <ul className="space-y-2">
              {condition.tips.map((tip, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600 dark:text-slate-400">
                  <i className="fas fa-check-circle text-emerald-500 mt-1 mr-2 ml-2"></i>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DietSection;
