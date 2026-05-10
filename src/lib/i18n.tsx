import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "te" | "hi";

const dict = {
  en: {
    brand: "KisanMitra AI",
    tagline: "AI-Powered Government Scheme Discovery Platform for Farmers",
    selectLang: "Select Your Language",
    start: "Start", login: "Login", register: "Register",
    home: "Home", dashboard: "Dashboard", profile: "Profile",
    documents: "Documents", tracking: "Tracking", about: "About",
    welcome: "Welcome", recommended: "Recommended Schemes for You",
    searchSchemes: "Search schemes...",
    voiceTitle: "Voice Assistant — Tap to speak",
    listening: "Listening...",
    voiceHint: "Try: \"Show schemes for me\" or \"Open dashboard\"",
    offline: "You are offline. Changes will sync when back online.",
    farmerProfile: "Farmer Profile Setup",
    profileSubtitle: "Fill your details so AI can recommend the best schemes for you",
    saveProfile: "Save Profile",
    fullName: "Full Name", village: "Village", district: "District",
    state: "State", landSize: "Land Size (acres)", landType: "Land Type",
    crops: "Crops Grown", income: "Annual Income Range",
    progress: "Profile completion",
    enterName: "Enter your name", villagePh: "Village name", districtPh: "District",
    selectState: "Select State", landSizePh: "e.g. 2.5",
    irrigated: "Irrigated", rainfed: "Rain-fed", dryland: "Dryland",
    cropsPh: "e.g. Rice, Cotton, Maize", selectRange: "Select range",
    profileSaved: "Profile Saved!",
    profileSavedDesc: "Your profile has been saved. AI will now recommend schemes tailored to you.",
    goDashboard: "Go to Dashboard",
    editProfile: "Edit Profile",
    completeProfile: "Complete your profile for better recommendations",
    farmer: "Farmer",
    uploadDocs: "Document Upload",
    uploadHint: "Drag & drop files or click to upload — OCR will verify automatically",
    dragDropClick: "Drag & drop or click to upload",
    verified: "Verified", verifying: "OCR verifying",
    secureNote: "Documents are encrypted and processed using OCR. Text is extracted, verified, and digitized.",
    appTracking: "Application Tracking",
    appTrackingSub: "Track all your scheme applications — no need to visit offices",
    approved: "Approved", pending: "Pending", rejected: "Rejected",
    backDashboard: "Back to Dashboard",
    appliedOn: "Applied",
    quickUpload: "Upload Documents", quickTrack: "Track Applications",
    matchPct: "match", noSchemes: "No schemes found matching your search.",
    micFill: "Speak to fill",
    aadhaarDoc: "Aadhaar / ID Proof", landDoc: "Land Documents",
    incomeDoc: "Income Proof", bankDoc: "Bank Passbook",
  },
  te: {
    brand: "కిసాన్‌మిత్ర AI",
    tagline: "రైతుల కోసం AI ఆధారిత ప్రభుత్వ పథకాల వేదిక",
    selectLang: "మీ భాషను ఎంచుకోండి",
    start: "ప్రారంభించండి", login: "లాగిన్", register: "నమోదు",
    home: "హోమ్", dashboard: "డాష్‌బోర్డ్", profile: "ప్రొఫైల్",
    documents: "పత్రాలు", tracking: "ట్రాకింగ్", about: "గురించి",
    welcome: "స్వాగతం", recommended: "మీ కోసం సిఫార్సు చేసిన పథకాలు",
    searchSchemes: "పథకాలను వెతకండి...",
    voiceTitle: "వాయిస్ సహాయకుడు — మాట్లాడటానికి నొక్కండి",
    listening: "వింటోంది...",
    voiceHint: "ఉదాహరణ: \"నాకు అర్హత ఉన్న పథకాలు చెప్పు\"",
    offline: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. ఇంటర్నెట్ వచ్చాక సింక్ అవుతుంది.",
    farmerProfile: "రైతు ప్రొఫైల్ సెటప్",
    profileSubtitle: "మీ వివరాలు నింపండి, AI మీకు ఉత్తమ పథకాలను సిఫార్సు చేస్తుంది",
    saveProfile: "ప్రొఫైల్ సేవ్ చేయండి",
    fullName: "పూర్తి పేరు", village: "గ్రామం", district: "జిల్లా",
    state: "రాష్ట్రం", landSize: "భూమి (ఎకరాలు)", landType: "భూమి రకం",
    crops: "పండించే పంటలు", income: "వార్షిక ఆదాయం",
    progress: "ప్రొఫైల్ పూర్తి",
    enterName: "మీ పేరు నమోదు చేయండి", villagePh: "గ్రామం పేరు", districtPh: "జిల్లా",
    selectState: "రాష్ట్రాన్ని ఎంచుకోండి", landSizePh: "ఉదా. 2.5",
    irrigated: "నీటిపారుదల", rainfed: "వర్షాధారిత", dryland: "శుష్క భూమి",
    cropsPh: "ఉదా. వరి, పత్తి, మొక్కజొన్న", selectRange: "ఎంచుకోండి",
    profileSaved: "ప్రొఫైల్ సేవ్ అయింది!",
    profileSavedDesc: "మీ ప్రొఫైల్ సేవ్ అయింది. AI ఇప్పుడు మీకు తగిన పథకాలను సిఫార్సు చేస్తుంది.",
    goDashboard: "డాష్‌బోర్డ్‌కు వెళ్లండి",
    editProfile: "ప్రొఫైల్ సవరించండి",
    completeProfile: "మెరుగైన సిఫార్సుల కోసం మీ ప్రొఫైల్ పూర్తి చేయండి",
    farmer: "రైతు",
    uploadDocs: "పత్రాల అప్‌లోడ్",
    uploadHint: "ఫైల్‌లను డ్రాగ్ చేయండి లేదా క్లిక్ చేయండి — OCR వెరిఫై చేస్తుంది",
    dragDropClick: "డ్రాగ్ చేయండి లేదా క్లిక్ చేసి అప్‌లోడ్ చేయండి",
    verified: "ధృవీకరించబడింది", verifying: "OCR ధృవీకరిస్తోంది",
    secureNote: "పత్రాలు ఎన్‌క్రిప్ట్ చేసి OCR ద్వారా ప్రాసెస్ అవుతాయి. టెక్స్ట్ సేకరించి ధృవీకరించబడుతుంది.",
    appTracking: "దరఖాస్తు ట్రాకింగ్",
    appTrackingSub: "అన్ని పథక దరఖాస్తులను ట్రాక్ చేయండి — కార్యాలయాలకు వెళ్లాల్సిన అవసరం లేదు",
    approved: "ఆమోదించబడింది", pending: "పెండింగ్", rejected: "తిరస్కరించబడింది",
    backDashboard: "డాష్‌బోర్డ్‌కు తిరిగి",
    appliedOn: "దరఖాస్తు చేసింది",
    quickUpload: "పత్రాలు అప్‌లోడ్", quickTrack: "దరఖాస్తులు ట్రాక్",
    matchPct: "మ్యాచ్", noSchemes: "మీ శోధనకు పథకాలు కనుగొనబడలేదు.",
    micFill: "నింపడానికి మాట్లాడండి",
    aadhaarDoc: "ఆధార్ / గుర్తింపు", landDoc: "భూమి పత్రాలు",
    incomeDoc: "ఆదాయ ధృవీకరణ", bankDoc: "బ్యాంక్ పాస్‌బుక్",
  },
  hi: {
    brand: "किसानमित्र AI",
    tagline: "किसानों के लिए AI-आधारित सरकारी योजना खोज प्लेटफ़ॉर्म",
    selectLang: "अपनी भाषा चुनें",
    start: "शुरू करें", login: "लॉगिन", register: "पंजीकरण",
    home: "होम", dashboard: "डैशबोर्ड", profile: "प्रोफ़ाइल",
    documents: "दस्तावेज़", tracking: "ट्रैकिंग", about: "परिचय",
    welcome: "स्वागत है", recommended: "आपके लिए अनुशंसित योजनाएं",
    searchSchemes: "योजनाएं खोजें...",
    voiceTitle: "वॉइस असिस्टेंट — बोलने के लिए टैप करें",
    listening: "सुन रहा है...",
    voiceHint: "उदाहरण: \"मेरे लिए योग्य योजनाएं बताओ\"",
    offline: "आप ऑफ़लाइन हैं। ऑनलाइन होने पर सिंक होगा।",
    farmerProfile: "किसान प्रोफ़ाइल सेटअप",
    profileSubtitle: "अपनी जानकारी भरें ताकि AI आपको सर्वोत्तम योजनाएं सुझा सके",
    saveProfile: "प्रोफ़ाइल सहेजें",
    fullName: "पूरा नाम", village: "गाँव", district: "ज़िला",
    state: "राज्य", landSize: "ज़मीन (एकड़)", landType: "ज़मीन का प्रकार",
    crops: "उगाई गई फसलें", income: "वार्षिक आय",
    progress: "प्रोफ़ाइल पूर्णता",
    enterName: "अपना नाम दर्ज करें", villagePh: "गाँव का नाम", districtPh: "ज़िला",
    selectState: "राज्य चुनें", landSizePh: "उदा. 2.5",
    irrigated: "सिंचित", rainfed: "वर्षा आधारित", dryland: "शुष्क भूमि",
    cropsPh: "उदा. चावल, कपास, मक्का", selectRange: "श्रेणी चुनें",
    profileSaved: "प्रोफ़ाइल सहेजी गई!",
    profileSavedDesc: "आपकी प्रोफ़ाइल सहेज ली गई। AI अब आपके लिए उपयुक्त योजनाएं सुझाएगा।",
    goDashboard: "डैशबोर्ड पर जाएं",
    editProfile: "प्रोफ़ाइल संपादित करें",
    completeProfile: "बेहतर सिफारिशों के लिए अपनी प्रोफ़ाइल पूरी करें",
    farmer: "किसान",
    uploadDocs: "दस्तावेज़ अपलोड",
    uploadHint: "फ़ाइलें खींचें या क्लिक करें — OCR सत्यापित करेगा",
    dragDropClick: "खींचें या अपलोड करने के लिए क्लिक करें",
    verified: "सत्यापित", verifying: "OCR सत्यापन कर रहा है",
    secureNote: "दस्तावेज़ एन्क्रिप्टेड हैं और OCR तकनीक से प्रोसेस होते हैं।",
    appTracking: "आवेदन ट्रैकिंग",
    appTrackingSub: "अपने सभी योजना आवेदन ट्रैक करें — कार्यालय जाने की ज़रूरत नहीं",
    approved: "स्वीकृत", pending: "लंबित", rejected: "अस्वीकृत",
    backDashboard: "डैशबोर्ड पर वापस",
    appliedOn: "आवेदन तिथि",
    quickUpload: "दस्तावेज़ अपलोड", quickTrack: "आवेदन ट्रैक",
    matchPct: "मैच", noSchemes: "आपकी खोज से मेल खाती कोई योजना नहीं मिली।",
    micFill: "भरने के लिए बोलें",
    aadhaarDoc: "आधार / पहचान प्रमाण", landDoc: "ज़मीन के दस्तावेज़",
    incomeDoc: "आय प्रमाण", bankDoc: "बैंक पासबुक",
  },
} as const;

export type TKey = keyof (typeof dict)["en"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: TKey) => string }>({
  lang: "en", setLang: () => {}, t: (k) => k,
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
  en: "en-IN", te: "te-IN", hi: "hi-IN",
};
