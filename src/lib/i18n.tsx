import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "te" | "hi";

const dict = {
  en: {
    brand: "KisanMitra AI",
    tagline: "AI-Powered Government Scheme Discovery Platform for Farmers",
    selectLang: "Select Your Language",
    start: "Start",
    login: "Login",
    register: "Register",
    home: "Home",
    dashboard: "Dashboard",
    profile: "Profile",
    documents: "Documents",
    tracking: "Tracking",
    about: "About",
    welcome: "Welcome",
    recommended: "Recommended Schemes for You",
    searchSchemes: "Search schemes...",
    voiceTitle: "Voice Assistant — Tap to speak",
    listening: "Listening...",
    voiceHint: "Try: \"Show schemes for me\" or \"Open dashboard\"",
    offline: "You are offline. Changes will sync when back online.",
    farmerProfile: "Farmer Profile Setup",
    saveProfile: "Save Profile",
    fullName: "Full Name",
    village: "Village",
    district: "District",
    state: "State",
    landSize: "Land Size (acres)",
    landType: "Land Type",
    crops: "Crops Grown",
    income: "Annual Income Range",
    progress: "Profile completion",
    uploadDocs: "Document Upload",
    uploadHint: "Drag & drop files or click to upload — OCR will verify automatically",
  },
  te: {
    brand: "కిసాన్‌మిత్ర AI",
    tagline: "రైతుల కోసం AI ఆధారిత ప్రభుత్వ పథకాల వేదిక",
    selectLang: "మీ భాషను ఎంచుకోండి",
    start: "ప్రారంభించండి",
    login: "లాగిన్",
    register: "నమోదు",
    home: "హోమ్",
    dashboard: "డాష్‌బోర్డ్",
    profile: "ప్రొఫైల్",
    documents: "పత్రాలు",
    tracking: "ట్రాకింగ్",
    about: "గురించి",
    welcome: "స్వాగతం",
    recommended: "మీ కోసం సిఫార్సు చేసిన పథకాలు",
    searchSchemes: "పథకాలను వెతకండి...",
    voiceTitle: "వాయిస్ సహాయకుడు — మాట్లాడటానికి నొక్కండి",
    listening: "వింటోంది...",
    voiceHint: "ఉదాహరణ: \"నాకు అర్హత ఉన్న పథకాలు చెప్పు\"",
    offline: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. ఇంటర్నెట్ వచ్చాక సింక్ అవుతుంది.",
    farmerProfile: "రైతు ప్రొఫైల్ సెటప్",
    saveProfile: "ప్రొఫైల్ సేవ్ చేయండి",
    fullName: "పూర్తి పేరు",
    village: "గ్రామం",
    district: "జిల్లా",
    state: "రాష్ట్రం",
    landSize: "భూమి (ఎకరాలు)",
    landType: "భూమి రకం",
    crops: "పండించే పంటలు",
    income: "వార్షిక ఆదాయం",
    progress: "ప్రొఫైల్ పూర్తి",
    uploadDocs: "పత్రాల అప్‌లోడ్",
    uploadHint: "ఫైల్‌లను డ్రాగ్ చేయండి లేదా క్లిక్ చేయండి — OCR వెరిఫై చేస్తుంది",
  },
  hi: {
    brand: "किसानमित्र AI",
    tagline: "किसानों के लिए AI-आधारित सरकारी योजना खोज प्लेटफ़ॉर्म",
    selectLang: "अपनी भाषा चुनें",
    start: "शुरू करें",
    login: "लॉगिन",
    register: "पंजीकरण",
    home: "होम",
    dashboard: "डैशबोर्ड",
    profile: "प्रोफ़ाइल",
    documents: "दस्तावेज़",
    tracking: "ट्रैकिंग",
    about: "परिचय",
    welcome: "स्वागत है",
    recommended: "आपके लिए अनुशंसित योजनाएं",
    searchSchemes: "योजनाएं खोजें...",
    voiceTitle: "वॉइस असिस्टेंट — बोलने के लिए टैप करें",
    listening: "सुन रहा है...",
    voiceHint: "उदाहरण: \"मेरे लिए योग्य योजनाएं बताओ\"",
    offline: "आप ऑफ़लाइन हैं। ऑनलाइन होने पर सिंक होगा।",
    farmerProfile: "किसान प्रोफ़ाइल सेटअप",
    saveProfile: "प्रोफ़ाइल सहेजें",
    fullName: "पूरा नाम",
    village: "गाँव",
    district: "ज़िला",
    state: "राज्य",
    landSize: "ज़मीन (एकड़)",
    landType: "ज़मीन का प्रकार",
    crops: "उगाई गई फसलें",
    income: "वार्षिक आय",
    progress: "प्रोफ़ाइल पूर्णता",
    uploadDocs: "दस्तावेज़ अपलोड",
    uploadHint: "फ़ाइलें खींचें या क्लिक करें — OCR सत्यापित करेगा",
  },
} as const;

export type TKey = keyof (typeof dict)["en"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (stored && ["en", "te", "hi"].includes(stored)) setLangState(stored);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (k: TKey) => (dict[lang][k] ?? dict.en[k] ?? k) as string;

  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

export const langToBCP47: Record<Lang, string> = {
  en: "en-IN",
  te: "te-IN",
  hi: "hi-IN",
};
