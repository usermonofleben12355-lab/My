
import React, { useState, useEffect, createContext, useContext } from 'react';
import { Language, Theme, UserProfile, Section, translations } from './types';
import Login from './components/Login';
import Onboarding from './components/Onboarding';
import Layout from './components/Layout';
import AIAssistant from './components/AIAssistant';
import AIDoctor from './components/AIDoctor';
import AICoach from './components/AICoach';
import DietSection from './components/DietSection';
import Profile from './components/Profile';
import Dashboard from './components/Dashboard';
import ChronicCare from './components/ChronicCare';

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  user: UserProfile | null;
  setUser: (u: UserProfile | null) => void;
  t: typeof translations.en;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeSection, setActiveSection] = useState<Section>('home');

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.className = lang === 'ar' ? 'rtl' : '';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [lang, theme]);

  if (!user) {
    return (
      <AppContext.Provider value={{ lang, setLang, theme, setTheme, user, setUser, t }}>
        <Login />
      </AppContext.Provider>
    );
  }

  if (!user.onboardingComplete) {
    return (
      <AppContext.Provider value={{ lang, setLang, theme, setTheme, user, setUser, t }}>
        <Onboarding />
      </AppContext.Provider>
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'home': return <Dashboard />;
      case 'doctor': return <AIDoctor />;
      case 'coach': return <AICoach />;
      case 'diet': return <DietSection />;
      case 'chronic': return <ChronicCare />;
      case 'chat': return <AIAssistant />;
      case 'profile': return <Profile />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, user, setUser, t }}>
      <Layout activeSection={activeSection} setActiveSection={setActiveSection}>
        {renderSection()}
      </Layout>
    </AppContext.Provider>
  );
};

export default App;
