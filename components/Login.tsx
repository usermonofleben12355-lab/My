
import React, { useState } from 'react';
import { useApp } from '../App';

const Login: React.FC = () => {
  const { setLang, lang, setUser, t } = useApp();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoggingIn(true);
    setTimeout(() => {
      // Mocked realistic history for the chart
      const history = [
        { date: '2023-10-01', weight: 80, steps: 4500, water: 1500 },
        { date: '2023-10-02', weight: 79.5, steps: 8000, water: 2000 },
        { date: '2023-10-03', weight: 79.8, steps: 6000, water: 1200 },
        { date: '2023-10-04', weight: 79.2, steps: 12000, water: 3000 },
        { date: '2023-10-05', weight: 78.8, steps: 7500, water: 1800 },
        { date: '2023-10-06', weight: 78.5, steps: 9000, water: 2200 },
        { date: new Date().toISOString().split('T')[0], weight: 78, steps: 2341, water: 500 },
      ];

      setUser({
        name: "Ahmad Mohammed",
        email: "ahmad.m@example.com",
        height: 178,
        weight: 78,
        age: 32,
        goal: 'muscle_gain',
        onboardingComplete: false,
        waterGoal: 2500,
        stepsGoal: 10000,
        history: history
      });
      setIsLoggingIn(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 p-6 relative">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-700 z-10">
        <div className="p-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white text-5xl mb-8 shadow-2xl shadow-blue-200 dark:shadow-none animate-bounce-slow">
            <i className="fas fa-heartbeat"></i>
          </div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-3 tracking-tighter">{t.appName}</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-10 leading-relaxed font-medium">{t.welcome}</p>
          
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl mb-12 w-full">
            <button 
              onClick={() => setLang('en')}
              className={`flex-1 py-3 rounded-xl transition-all font-bold text-sm ${lang === 'en' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-md' : 'text-slate-400'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLang('ar')}
              className={`flex-1 py-3 rounded-xl transition-all font-bold text-sm ${lang === 'ar' ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-md' : 'text-slate-400'}`}
            >
              العربية
            </button>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoggingIn}
            className="w-full flex items-center justify-center space-x-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 py-4 rounded-2xl text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm active:scale-95 disabled:opacity-50"
          >
            {isLoggingIn ? (
              <i className="fas fa-circle-notch fa-spin text-blue-600"></i>
            ) : (
              <>
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className={lang === 'ar' ? 'mr-3' : 'ml-3'}>{t.googleLogin}</span>
              </>
            )}
          </button>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/50 px-8 py-5 text-center border-t border-slate-100 dark:border-slate-700">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Trusted by 10M+ Health Enthusiasts</p>
        </div>
      </div>
      <div className="mt-8 text-center opacity-30">
        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase">made by mohamed elshamy</span>
      </div>
    </div>
  );
};

export default Login;
