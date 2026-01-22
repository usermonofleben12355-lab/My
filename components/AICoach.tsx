
import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../App';
import { chatWithGemini } from '../services/geminiService';
import { Message } from '../types';

const AICoach: React.FC = () => {
  const { t, lang, user } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: lang === 'ar' ? `مرحباً بك يا بطل! أنا مدربك الرياضي. ارفع فيديو لتمرينك أو اسألني عن خطة تدريب للجيم أو كرة القدم.` : `Welcome Champ! I'm your AI Athletic Coach. Upload a video of your form or ask me for a gym/football plan.` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { scrollRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0]);
  };

  const handleSend = async () => {
    if (!input.trim() && !selectedFile) return;
    const userText = input;
    const userMsg: Message = { role: 'user', text: userText };
    setInput('');
    setIsLoading(true);
    setMessages(prev => [...prev, userMsg]);

    let attachment: { data: string, mimeType: string } | undefined;
    if (selectedFile) {
      const reader = new FileReader();
      attachment = await new Promise((resolve) => {
        reader.onload = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve({ data: base64, mimeType: selectedFile.type });
        };
        reader.readAsDataURL(selectedFile);
      });
      setSelectedFile(null);
    }

    const prompt = `Athletic Coach Mode: ${userText}. Focus on gym/football performance. Analyze form if video provided. User goal: ${user?.goal}.`;
    const aiResponse = await chatWithGemini(prompt, messages.map(m => ({ role: m.role, text: m.text })), attachment);
    
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    setIsLoading(false);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-gradient-to-br from-orange-500 to-amber-700 p-5 rounded-2xl text-white shadow-lg mb-4">
        <h2 className="text-xl font-bold flex items-center mb-1">
          <i className="fas fa-running mr-2 ml-2"></i>
          {t.aiCoach}
        </h2>
        <p className="text-amber-100 text-xs opacity-90">{lang === 'ar' ? 'مدرب شخصي للجيم وكرة القدم.' : 'Personal trainer for Gym & Football.'}</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 px-2 min-h-[350px]">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${
              m.role === 'user' ? 'bg-orange-600 text-white rounded-br-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none'
            }`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      <div className="sticky bottom-0 bg-white dark:bg-slate-900 pt-2 space-y-2 transition-colors">
        {selectedFile && (
          <div className="flex items-center justify-between bg-orange-50 dark:bg-orange-900/20 p-2 rounded-lg border border-orange-100 dark:border-orange-800">
            <span className="text-xs text-orange-600 dark:text-orange-400 truncate max-w-[200px]">{selectedFile.name}</span>
            <button onClick={() => setSelectedFile(null)} className="text-orange-600 dark:text-orange-400"><i className="fas fa-times"></i></button>
          </div>
        )}
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <label className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-xl cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700">
            <i className="fas fa-video text-slate-500"></i>
            <input type="file" className="hidden" accept="video/*" onChange={handleFileUpload} />
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.coachPlaceholder}
            className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 transition-all outline-none"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="w-10 h-10 bg-orange-600 text-white rounded-xl shadow-md flex items-center justify-center hover:bg-orange-700 disabled:opacity-50"
          >
            <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : (lang === 'ar' ? 'fa-arrow-left' : 'fa-paper-plane')}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
