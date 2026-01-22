
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../App';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';

const ChronicCare: React.FC = () => {
  const { t, lang, user, setUser } = useApp();
  const [activeTab, setActiveTab] = useState<'sugar' | 'pressure'>('sugar');
  const [readingValue, setReadingValue] = useState('');
  const [readingValueExtra, setReadingValueExtra] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: lang === 'ar' ? "أهلاً بك في قسم الرعاية الخاصة. أنا هنا لمساعدتك في مراقبة مستويات السكر والضغط لديك. كيف يمكنني مساعدتك اليوم؟" : "Welcome to the Specialized Care section. I'm here to help you monitor your sugar and pressure levels. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleAddReading = () => {
    if (!readingValue || !user) return;
    const today = new Date().toISOString().split('T')[0];
    const newHistory = [...user.history];
    const todayIndex = newHistory.findIndex(h => h.date === today);

    if (activeTab === 'sugar') {
      const val = parseFloat(readingValue);
      if (todayIndex >= 0) newHistory[todayIndex].glucose = val;
      else newHistory.push({ date: today, weight: user.weight, steps: 0, water: 0, glucose: val });
    } else {
      const sys = parseFloat(readingValue);
      const dia = parseFloat(readingValueExtra);
      if (todayIndex >= 0) {
        newHistory[todayIndex].bp_sys = sys;
        newHistory[todayIndex].bp_dia = dia;
      } else {
        newHistory.push({ date: today, weight: user.weight, steps: 0, water: 0, bp_sys: sys, bp_dia: dia });
      }
    }

    setUser({ ...user, history: newHistory });
    setReadingValue('');
    setReadingValueExtra('');
    alert(lang === 'ar' ? 'تمت إضافة القراءة بنجاح' : 'Reading added successfully');
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setIsLoading(true);

    const context = activeTab === 'sugar' ? 'Diabetes Management' : 'Hypertension Management';
    const latestReading = user?.history[user?.history.length - 1];
    const prompt = `[Chronic Care Mode - ${context}] User Query: ${userText}. Latest Data: Glucose ${latestReading?.glucose}mg/dL, BP ${latestReading?.bp_sys}/${latestReading?.bp_dia}mmHg.`;
    
    const aiResponse = await chatWithGemini(prompt, messages.map(m => ({ role: m.role, text: m.text })));
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full space-y-4 animate-in">
      {/* Header Cards */}
      <div className="bg-gradient-to-br from-cyan-600 to-blue-800 p-5 rounded-3xl text-white shadow-lg">
        <h2 className="text-xl font-bold flex items-center mb-1">
          <i className="fas fa-hand-holding-medical mr-2 ml-2"></i>
          {t.chronicCare}
        </h2>
        <p className="text-blue-100 text-xs opacity-90">{lang === 'ar' ? 'نظام متكامل لمتابعة السكر والضغط بالذكاء الاصطناعي' : 'Integrated system for tracking sugar & pressure with AI'}</p>
      </div>

      {/* Tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
        <button 
          onClick={() => setActiveTab('sugar')}
          className={`flex-1 py-3 rounded-xl transition-all font-bold text-sm flex items-center justify-center ${activeTab === 'sugar' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-md' : 'text-slate-400'}`}
        >
          <i className="fas fa-droplet mr-2 ml-2"></i>
          {t.glucose}
        </button>
        <button 
          onClick={() => setActiveTab('pressure')}
          className={`flex-1 py-3 rounded-xl transition-all font-bold text-sm flex items-center justify-center ${activeTab === 'pressure' ? 'bg-white dark:bg-slate-700 text-red-600 shadow-md' : 'text-slate-400'}`}
        >
          <i className="fas fa-heart-pulse mr-2 ml-2"></i>
          {t.bp}
        </button>
      </div>

      {/* Data Input Card */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex space-x-3 rtl:space-x-reverse">
          <div className="flex-1 space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activeTab === 'sugar' ? `${t.glucose} (mg/dL)` : t.sys}</label>
            <input 
              type="number" 
              value={readingValue}
              onChange={(e) => setReadingValue(e.target.value)}
              placeholder="000"
              className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-blue-500 outline-none" 
            />
          </div>
          {activeTab === 'pressure' && (
            <div className="flex-1 space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.dia}</label>
              <input 
                type="number" 
                value={readingValueExtra}
                onChange={(e) => setReadingValueExtra(e.target.value)}
                placeholder="000"
                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-900 dark:text-slate-100 font-bold focus:ring-2 focus:ring-red-500 outline-none" 
              />
            </div>
          )}
        </div>
        <button 
          onClick={handleAddReading}
          className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-tighter text-white transition-all active:scale-95 ${activeTab === 'sugar' ? 'bg-blue-600 shadow-blue-200' : 'bg-red-600 shadow-red-200'} shadow-lg`}
        >
          {t.addReading}
        </button>
      </div>

      {/* specialized AI Chat */}
      <div className="flex-1 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col overflow-hidden min-h-[300px]">
        <div className="p-4 border-b border-slate-50 dark:border-slate-700 flex items-center">
          <div className={`w-2 h-2 rounded-full animate-pulse mr-2 ml-2 ${activeTab === 'sugar' ? 'bg-blue-500' : 'bg-red-500'}`}></div>
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{t.chronicAI}</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                m.role === 'user' 
                  ? (activeTab === 'sugar' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-red-600 text-white rounded-br-none')
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 rounded-bl-none'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>

        <div className="p-4 border-t border-slate-50 dark:border-slate-700 flex items-center space-x-2 rtl:space-x-reverse">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chronicPlaceholder}
            className="flex-1 bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-slate-100 focus:ring-1 focus:ring-slate-300 outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className={`w-10 h-10 rounded-xl text-white flex items-center justify-center transition-all ${activeTab === 'sugar' ? 'bg-blue-600' : 'bg-red-600'} disabled:opacity-50`}
          >
            <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : (lang === 'ar' ? 'fa-arrow-left' : 'fa-paper-plane')}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChronicCare;
