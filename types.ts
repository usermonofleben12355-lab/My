
export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface VitalsHistory {
  date: string;
  weight: number;
  water: number;
  steps: number;
  glucose?: number;
  bp_sys?: number;
  bp_dia?: number;
}

export interface UserProfile {
  name: string;
  email: string;
  height: number;
  weight: number;
  age: number;
  goal: 'fat_loss' | 'muscle_gain' | 'maintenance';
  onboardingComplete: boolean;
  waterGoal: number;
  stepsGoal: number;
  history: VitalsHistory[];
}

export type Section = 'home' | 'doctor' | 'coach' | 'diet' | 'chat' | 'profile' | 'chronic';

export interface Message {
  role: 'user' | 'model';
  text: string;
  attachments?: string[];
}

export const translations = {
  en: {
    appName: "My Health",
    login: "Login",
    welcome: "Welcome to My Health",
    googleLogin: "Sign in with Google",
    height: "Height (cm)",
    weight: "Weight (kg)",
    age: "Age",
    save: "Save & Continue",
    home: "Home",
    aiAssistant: "GPT-5 Assistant",
    aiDoctor: "AI Doctor",
    aiCoach: "AI Fitness Coach",
    dietNeeds: "Dietary Guidance",
    gymAssistant: "Gym & Fitness",
    footballExercises: "Football Training",
    profile: "Profile",
    chatPlaceholder: "Ask GPT-5 anything...",
    doctorPlaceholder: "Describe symptoms to AI Doctor...",
    coachPlaceholder: "Ask Coach for a video plan...",
    uploadVideo: "Upload Video for Analysis",
    diabetes: "Diabetes Management",
    bloodPressure: "High Blood Pressure",
    heartConditions: "Heart Health",
    fatLoss: "Fat Loss Plan",
    muscleGain: "Muscle Gain Plan",
    dribbling: "Dribbling Drills",
    shooting: "Shooting Practice",
    stamina: "Stamina Building",
    send: "Send",
    language: "Language",
    logout: "Logout",
    onboardingTitle: "Complete Your Profile",
    onboardingDesc: "Please provide your details to personalize your AI health experience.",
    doctorDisclaimer: "Note: AI Doctor is for informational purposes only.",
    settings: "Settings",
    theme: "Appearance",
    light: "Light",
    dark: "Dark",
    english: "English",
    arabic: "Arabic",
    vitals: "Daily Vitals",
    steps: "Steps",
    water: "Water",
    goal: "Goal",
    bmi: "Your BMI",
    weightHistory: "Weight History",
    healthScore: "Health Score",
    chronicCare: "Chronic Care",
    glucose: "Glucose",
    bp: "Blood Pressure",
    sys: "Systolic",
    dia: "Diastolic",
    addReading: "Add Reading",
    chronicAI: "Chronic Care AI",
    chronicPlaceholder: "Ask about your sugar or pressure levels..."
  },
  ar: {
    appName: "صحتي",
    login: "تسجيل الدخول",
    welcome: "مرحباً بك في تطبيق صحتي",
    googleLogin: "تسجيل الدخول باستخدام جوجل",
    height: "الطول (سم)",
    weight: "الوزن (كجم)",
    age: "العمر",
    save: "حفظ ومتابعة",
    home: "الرئيسية",
    aiAssistant: "مساعد GPT-5",
    aiDoctor: "طبيب الذكاء الاصطناعي",
    aiCoach: "مدرب الذكاء الاصطناعي",
    dietNeeds: "الإرشادات الغذائية",
    gymAssistant: "الجيم واللياقة",
    footballExercises: "تدريبات كرة القدم",
    profile: "الملف الشخصي",
    chatPlaceholder: "اسأل GPT-5 عن أي شيء...",
    doctorPlaceholder: "اشرح أعراضك لطبيب الذكاء الاصطناعي...",
    coachPlaceholder: "اطلب من مدربك خطة تدريب فيديو...",
    uploadVideo: "رفع فيديو للتحليل",
    diabetes: "إدارة السكري",
    bloodPressure: "ارتفاع ضغط الدم",
    heartConditions: "صحة القلب",
    fatLoss: "خطة حرق الدهون",
    muscleGain: "خطة زيادة العضلات",
    dribbling: "تمارين المراوغة",
    shooting: "تدريب التسديد",
    stamina: "بناء اللياقة البدنية",
    send: "إرسال",
    language: "اللغة",
    logout: "تسجيل الخروج",
    onboardingTitle: "أكمل ملفك الشخصي",
    onboardingDesc: "يرجى تقديم تفاصيلك لتخصيص تجربة الصحة بالذكاء الاصطناعي.",
    doctorDisclaimer: "ملاحظة: طبيب الذكاء الاصطناعي للمعلومات فقط.",
    settings: "الإعدادات",
    theme: "المظهر",
    light: "فاتح",
    dark: "داكن",
    english: "الإنجليزية",
    arabic: "العربية",
    vitals: "العلامات الحيوية",
    steps: "الخطوات",
    water: "الماء",
    goal: "الهدف",
    bmi: "مؤشر كتلة الجسم",
    weightHistory: "سجل الوزن",
    healthScore: "تقييم الصحة",
    chronicCare: "رعاية المزمنين",
    glucose: "السكر",
    bp: "ضغط الدم",
    sys: "الانقباضي",
    dia: "الانبساطي",
    addReading: "إضافة قراءة",
    chronicAI: "مساعد الأمراض المزمنة",
    chronicPlaceholder: "اسأل عن مستويات السكر أو الضغط..."
  }
};
