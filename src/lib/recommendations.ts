import type { Lang } from "./i18n";

export type FarmerCategory = "marginal" | "small" | "medium" | "large";

export type FarmerProfile = {
  name?: string;
  village?: string;
  district?: string;
  state?: string;
  landSize?: string; // acres
  landType?: "irrigated" | "rainfed" | "dryland" | string;
  crops?: string;
  income?: string; // "below-1L" | "1L-3L" | "3L-5L" | "above-5L"
  farmerCategory?: FarmerCategory | string;
  aadhaarVerified?: boolean;
  bankLinked?: boolean;
  gender?: "male" | "female" | string;
};

export type Recommendation = {
  id: string;
  emoji: string;
  name: string;
  benefit: string;
  match: number;          // 0-100
  status: "eligible" | "partial" | "not-eligible";
  reasons: string[];      // localized
  benefitAmount: string;  // localized
  requiredDocs: string[]; // localized
};

const labels = {
  en: {
    landUnder2: "Land holding under 2 acres — small/marginal farmer category",
    landUnder5: "Land holding under 5 acres",
    landOver5: "Large land holding (5+ acres) — eligible for infrastructure schemes",
    cropRice: "Rice cultivation detected — Kharif insurance applicable",
    cropCotton: "Cotton cultivation — high-risk crop, insurance prioritized",
    cropWheat: "Wheat cultivation — Rabi insurance applicable",
    cropPulses: "Pulses cultivation — MSP & subsidy eligible",
    cropAny: "Notified crop under PMFBY",
    incomeLow: "Annual income below ₹3L — priority category",
    incomeHigh: "Higher income bracket — capital schemes prioritized",
    irrigated: "Irrigated land — drip/sprinkler subsidy applicable",
    rainfed: "Rain-fed land — drought relief schemes applicable",
    dryland: "Dryland farming — water harvesting subsidy applicable",
    aadhaar: "Aadhaar verified",
    bank: "Bank account linked",
    state: "State-resident benefits applicable",
    womenPriority: "Women farmer priority category",
    notSmall: "Not in small/marginal farmer category",
    noIrrigation: "Irrigation infrastructure not declared",
    noAadhaar: "Aadhaar not verified — required for DBT",
  },
  te: {
    landUnder2: "2 ఎకరాల లోపు భూమి — చిన్న/సన్నకారు రైతు వర్గం",
    landUnder5: "5 ఎకరాల లోపు భూమి",
    landOver5: "పెద్ద భూమి (5+ ఎకరాలు) — మౌలిక సదుపాయ పథకాలకు అర్హత",
    cropRice: "వరి సాగు గుర్తించబడింది — ఖరీఫ్ బీమా వర్తిస్తుంది",
    cropCotton: "పత్తి సాగు — అధిక రిస్క్, బీమా ప్రాధాన్యత",
    cropWheat: "గోధుమ సాగు — రబీ బీమా వర్తిస్తుంది",
    cropPulses: "పప్పుధాన్యాల సాగు — MSP & సబ్సిడీ అర్హత",
    cropAny: "PMFBY కింద నోటిఫై చేయబడిన పంట",
    incomeLow: "వార్షిక ఆదాయం ₹3L లోపు — ప్రాధాన్యత వర్గం",
    incomeHigh: "ఎక్కువ ఆదాయ స్థాయి — మూలధన పథకాలకు ప్రాధాన్యత",
    irrigated: "నీటిపారుదల భూమి — డ్రిప్/స్ప్రింక్లర్ సబ్సిడీ వర్తిస్తుంది",
    rainfed: "వర్షాధార భూమి — కరువు సహాయ పథకాలు వర్తిస్తాయి",
    dryland: "శుష్క వ్యవసాయం — నీటి సంరక్షణ సబ్సిడీ వర్తిస్తుంది",
    aadhaar: "ఆధార్ ధృవీకరించబడింది",
    bank: "బ్యాంక్ ఖాతా లింక్ చేయబడింది",
    state: "రాష్ట్ర నివాస ప్రయోజనాలు వర్తిస్తాయి",
    womenPriority: "మహిళా రైతు ప్రాధాన్యత వర్గం",
    notSmall: "చిన్న/సన్నకారు వర్గంలో లేరు",
    noIrrigation: "నీటిపారుదల ప్రకటించబడలేదు",
    noAadhaar: "ఆధార్ ధృవీకరించబడలేదు — DBT కోసం అవసరం",
  },
  hi: {
    landUnder2: "2 एकड़ से कम भूमि — लघु/सीमांत किसान श्रेणी",
    landUnder5: "5 एकड़ से कम भूमि",
    landOver5: "बड़ी जोत (5+ एकड़) — बुनियादी ढाँचा योजनाओं के पात्र",
    cropRice: "चावल की खेती — खरीफ बीमा लागू",
    cropCotton: "कपास की खेती — उच्च-जोखिम, बीमा प्राथमिकता",
    cropWheat: "गेहूँ की खेती — रबी बीमा लागू",
    cropPulses: "दलहन खेती — MSP & सब्सिडी पात्र",
    cropAny: "PMFBY के तहत अधिसूचित फसल",
    incomeLow: "वार्षिक आय ₹3L से कम — प्राथमिकता श्रेणी",
    incomeHigh: "उच्च आय वर्ग — पूँजी योजनाओं को प्राथमिकता",
    irrigated: "सिंचित भूमि — ड्रिप/स्प्रिंकलर सब्सिडी लागू",
    rainfed: "वर्षा-आधारित — सूखा राहत योजनाएँ लागू",
    dryland: "शुष्क खेती — जल संरक्षण सब्सिडी लागू",
    aadhaar: "आधार सत्यापित",
    bank: "बैंक खाता जुड़ा है",
    state: "राज्य निवासी लाभ लागू",
    womenPriority: "महिला किसान प्राथमिकता श्रेणी",
    notSmall: "लघु/सीमांत श्रेणी में नहीं",
    noIrrigation: "सिंचाई घोषित नहीं",
    noAadhaar: "आधार सत्यापित नहीं — DBT के लिए आवश्यक",
  },
} as const;

const schemeMeta: Record<string, { emoji: string; i18n: Record<Lang, { name: string; benefit: string; amount: string; docs: string[] }> }> = {
  "pm-kisan": {
    emoji: "💰",
    i18n: {
      en: { name: "PM-KISAN Samman Nidhi", benefit: "₹6,000/year direct transfer", amount: "₹6,000 / year (3 installments)", docs: ["Aadhaar", "Land Records", "Bank Passbook"] },
      te: { name: "PM-కిసాన్ సమ్మాన్ నిధి", benefit: "సంవత్సరానికి ₹6,000 నేరుగా బ్యాంక్‌కు", amount: "సంవత్సరానికి ₹6,000 (3 వాయిదాలు)", docs: ["ఆధార్", "భూమి రికార్డులు", "బ్యాంక్ పాస్‌బుక్"] },
      hi: { name: "पीएम-किसान सम्मान निधि", benefit: "₹6,000/वर्ष सीधे बैंक में", amount: "₹6,000/वर्ष (3 किस्तों में)", docs: ["आधार", "भूमि अभिलेख", "बैंक पासबुक"] },
    },
  },
  "pmfby": {
    emoji: "🛡️",
    i18n: {
      en: { name: "PM Fasal Bima Yojana", benefit: "Crop insurance at low premium", amount: "Up to ₹2,00,000 coverage / acre", docs: ["Aadhaar", "Land/Lease", "Sowing Certificate", "Bank Details"] },
      te: { name: "PM ఫసల్ బీమా యోజన", benefit: "తక్కువ ప్రీమియంతో పంట బీమా", amount: "ఎకరానికి ₹2,00,000 వరకు కవరేజ్", docs: ["ఆధార్", "భూమి/కౌలు", "విత్తన ధృవీకరణ", "బ్యాంక్ వివరాలు"] },
      hi: { name: "पीएम फसल बीमा योजना", benefit: "कम प्रीमियम पर फसल बीमा", amount: "₹2,00,000 तक प्रति एकड़ कवरेज", docs: ["आधार", "भूमि/पट्टा", "बुवाई प्रमाण", "बैंक विवरण"] },
    },
  },
  "kcc": {
    emoji: "💳",
    i18n: {
      en: { name: "Kisan Credit Card", benefit: "Low-interest farm loans up to ₹3L", amount: "Up to ₹3,00,000 @ 4% interest", docs: ["Aadhaar", "Land Documents", "Photos", "Bank Form"] },
      te: { name: "కిసాన్ క్రెడిట్ కార్డ్", benefit: "₹3 లక్షల వరకు తక్కువ వడ్డీ రుణం", amount: "₹3,00,000 వరకు @ 4% వడ్డీ", docs: ["ఆధార్", "భూమి పత్రాలు", "ఫొటోలు", "బ్యాంక్ ఫారం"] },
      hi: { name: "किसान क्रेडिट कार्ड", benefit: "₹3 लाख तक कम ब्याज ऋण", amount: "₹3,00,000 तक @ 4% ब्याज", docs: ["आधार", "भूमि दस्तावेज़", "फ़ोटो", "बैंक फ़ॉर्म"] },
    },
  },
  "soil-health": {
    emoji: "🧪",
    i18n: {
      en: { name: "Soil Health Card Scheme", benefit: "Free soil testing & recommendations", amount: "Free (issued every 2 years)", docs: ["Aadhaar", "Land Details"] },
      te: { name: "నేల ఆరోగ్య కార్డ్ పథకం", benefit: "ఉచిత నేల పరీక్ష & సిఫార్సులు", amount: "ఉచితం (ప్రతి 2 సంవత్సరాలకు)", docs: ["ఆధార్", "భూమి వివరాలు"] },
      hi: { name: "मृदा स्वास्थ्य कार्ड योजना", benefit: "मुफ़्त मृदा परीक्षण और सिफ़ारिशें", amount: "मुफ़्त (हर 2 साल)", docs: ["आधार", "भूमि विवरण"] },
    },
  },
  "mksp": {
    emoji: "👩‍🌾",
    i18n: {
      en: { name: "Mahila Kisan Sashaktikaran", benefit: "Training & resources for women farmers", amount: "Training + ₹15,000–₹50,000 grant", docs: ["Aadhaar", "SHG Proof", "Land Documents"] },
      te: { name: "మహిళా కిసాన్ సశక్తీకరణ", benefit: "మహిళా రైతులకు శిక్షణ & వనరులు", amount: "శిక్షణ + ₹15,000–₹50,000 గ్రాంట్", docs: ["ఆధార్", "SHG ధృవీకరణ", "భూమి పత్రాలు"] },
      hi: { name: "महिला किसान सशक्तिकरण", benefit: "महिला किसानों के लिए प्रशिक्षण और संसाधन", amount: "प्रशिक्षण + ₹15,000–₹50,000 अनुदान", docs: ["आधार", "SHG प्रमाण", "भूमि दस्तावेज़"] },
    },
  },
  "pmksy": {
    emoji: "💧",
    i18n: {
      en: { name: "PM Krishi Sinchayee Yojana", benefit: "Micro-irrigation (drip/sprinkler) subsidy up to 55%", amount: "Up to 55% subsidy on equipment", docs: ["Aadhaar", "Land Records", "Quotation", "Bank Details"] },
      te: { name: "PM కృషి సించాయీ యోజన", benefit: "డ్రిప్/స్ప్రింక్లర్‌పై 55% వరకు సబ్సిడీ", amount: "పరికరాలపై 55% వరకు సబ్సిడీ", docs: ["ఆధార్", "భూమి రికార్డులు", "కోటేషన్", "బ్యాంక్ వివరాలు"] },
      hi: { name: "पीएम कृषि सिंचाई योजना", benefit: "ड्रिप/स्प्रिंकलर पर 55% तक सब्सिडी", amount: "उपकरण पर 55% तक सब्सिडी", docs: ["आधार", "भूमि अभिलेख", "कोटेशन", "बैंक विवरण"] },
    },
  },
  "smam": {
    emoji: "🚜",
    i18n: {
      en: { name: "Sub-Mission on Agricultural Mechanization", benefit: "40–50% subsidy on tractors & farm equipment", amount: "Up to ₹1,25,000 subsidy", docs: ["Aadhaar", "Land Records (5+ acres)", "Quotation", "Bank Details"] },
      te: { name: "వ్యవసాయ యాంత్రీకరణ ఉప-మిషన్", benefit: "ట్రాక్టర్‌లు & పరికరాలపై 40–50% సబ్సిడీ", amount: "₹1,25,000 వరకు సబ్సిడీ", docs: ["ఆధార్", "భూమి రికార్డులు (5+ ఎకరాలు)", "కోటేషన్", "బ్యాంక్ వివరాలు"] },
      hi: { name: "कृषि यंत्रीकरण उप-मिशन", benefit: "ट्रैक्टर & उपकरण पर 40–50% सब्सिडी", amount: "₹1,25,000 तक सब्सिडी", docs: ["आधार", "भूमि अभिलेख (5+ एकड़)", "कोटेशन", "बैंक विवरण"] },
    },
  },
  "nfsm-pulses": {
    emoji: "🌱",
    i18n: {
      en: { name: "NFSM — Pulses Mission", benefit: "Seed subsidy & ₹4,000/ha assistance for pulse growers", amount: "₹4,000 / hectare + free seeds", docs: ["Aadhaar", "Land Records", "Sowing Proof"] },
      te: { name: "NFSM — పప్పుధాన్యాల మిషన్", benefit: "విత్తన సబ్సిడీ & హెక్టారుకు ₹4,000 సహాయం", amount: "హెక్టారుకు ₹4,000 + ఉచిత విత్తనాలు", docs: ["ఆధార్", "భూమి రికార్డులు", "విత్తన ధృవీకరణ"] },
      hi: { name: "NFSM — दलहन मिशन", benefit: "बीज सब्सिडी & ₹4,000/हे. सहायता", amount: "₹4,000/हेक्टेयर + मुफ़्त बीज", docs: ["आधार", "भूमि अभिलेख", "बुवाई प्रमाण"] },
    },
  },
  "drought-relief": {
    emoji: "🌵",
    i18n: {
      en: { name: "State Drought Relief Assistance", benefit: "Input subsidy for rain-fed/dryland farmers", amount: "₹8,500–₹13,500 / hectare", docs: ["Aadhaar", "Land Records", "Patwari Report"] },
      te: { name: "రాష్ట్ర కరువు సహాయ పథకం", benefit: "వర్షాధార/శుష్క రైతులకు ఇన్‌పుట్ సబ్సిడీ", amount: "హెక్టారుకు ₹8,500–₹13,500", docs: ["ఆధార్", "భూమి రికార్డులు", "VRO నివేదిక"] },
      hi: { name: "राज्य सूखा राहत सहायता", benefit: "वर्षा-आधारित/शुष्क किसानों को इनपुट सब्सिडी", amount: "₹8,500–₹13,500 / हेक्टेयर", docs: ["आधार", "भूमि अभिलेख", "पटवारी रिपोर्ट"] },
    },
  },
};

function parseLand(p: FarmerProfile) { return parseFloat(p.landSize || "0") || 0; }
function cropsList(p: FarmerProfile) {
  return (p.crops || "").toLowerCase().split(/[, ]+/).filter(Boolean);
}
function hasCrop(p: FarmerProfile, ...needles: string[]) {
  const cs = cropsList(p);
  return needles.some((n) => cs.some((c) => c.includes(n)));
}
function incomeLevel(p: FarmerProfile): "low" | "mid" | "high" {
  if (p.income === "below-1L" || p.income === "1L-3L") return "low";
  if (p.income === "above-5L") return "high";
  return "mid";
}

export function recommendSchemes(profile: FarmerProfile | null, lang: Lang): Recommendation[] {
  const L = labels[lang];
  const p = profile || {};
  const land = parseLand(p);
  const inc = incomeLevel(p);
  const crops = cropsList(p);
  const aadhaar = p.aadhaarVerified !== false; // default true after profile
  const bank = p.bankLinked !== false;

  const meta = (id: string) => schemeMeta[id].i18n[lang];

  const results: Recommendation[] = [];

  // PM-KISAN: small/marginal farmers (<2 acres ideal, <5 acres acceptable)
  {
    let score = 25; const reasons: string[] = [];
    const cat = p.farmerCategory;
    if (cat === "marginal" || cat === "small") { score += 30; reasons.push(L.landUnder2); }
    else if (cat === "medium") { score += 10; reasons.push(L.landUnder5); }
    else if (cat === "large") { score -= 10; }
    if (land > 0 && land <= 2) { score += 25; if (cat !== "marginal" && cat !== "small") reasons.push(L.landUnder2); }
    else if (land > 0 && land <= 5) { score += 15; }
    else if (land > 5) { score -= 5; }
    if (inc === "low") { score += 15; reasons.push(L.incomeLow); }
    if (aadhaar) { score += 5; reasons.push(L.aadhaar); } else reasons.push(L.noAadhaar);
    if (bank) { score += 5; reasons.push(L.bank); }
    const m = meta("pm-kisan");
    results.push({ id: "pm-kisan", emoji: schemeMeta["pm-kisan"].emoji, name: m.name, benefit: m.benefit,
      match: Math.max(10, Math.min(99, score)), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons, benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // PMFBY: depends on crops
  {
    let score = 20; const reasons: string[] = [];
    if (hasCrop(p, "rice", "paddy", "వరి", "चावल", "धान")) { score += 35; reasons.push(L.cropRice); }
    if (hasCrop(p, "cotton", "పత్తి", "कपास")) { score += 35; reasons.push(L.cropCotton); }
    if (hasCrop(p, "wheat", "గోధుమ", "गेहूँ", "गेहू")) { score += 30; reasons.push(L.cropWheat); }
    if (crops.length > 0 && reasons.length === 0) { score += 20; reasons.push(L.cropAny); }
    if (land > 0) score += 10;
    if (p.landType === "rainfed" || p.landType === "dryland") { score += 10; }
    const m = meta("pmfby");
    results.push({ id: "pmfby", emoji: schemeMeta["pmfby"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(98, score), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons: reasons.length ? reasons : [L.cropAny], benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // KCC: any land-holding farmer
  {
    let score = 30; const reasons: string[] = [];
    if (land > 0) { score += 30; reasons.push(land <= 2 ? L.landUnder2 : land <= 5 ? L.landUnder5 : L.landOver5); }
    if (inc === "mid" || inc === "high") { score += 15; reasons.push(L.incomeHigh); }
    if (aadhaar) { score += 10; reasons.push(L.aadhaar); }
    if (bank) { score += 10; reasons.push(L.bank); }
    const m = meta("kcc");
    results.push({ id: "kcc", emoji: schemeMeta["kcc"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(96, score), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons, benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // Soil health: all farmers
  {
    let score = 55; const reasons: string[] = [];
    if (land > 0) { score += 20; reasons.push(L.landUnder5); }
    if (p.state) { score += 10; reasons.push(L.state); }
    const m = meta("soil-health");
    results.push({ id: "soil-health", emoji: schemeMeta["soil-health"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(92, score), status: "eligible",
      reasons, benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // Mahila Kisan (women)
  {
    let score = 10; const reasons: string[] = [];
    if (p.gender === "female") { score += 60; reasons.push(L.womenPriority); }
    if (land > 0 && land <= 5) { score += 15; reasons.push(L.landUnder5); }
    if (inc === "low") { score += 10; reasons.push(L.incomeLow); }
    const m = meta("mksp");
    results.push({ id: "mksp", emoji: schemeMeta["mksp"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(95, score), status: score >= 70 ? "eligible" : score >= 40 ? "partial" : "not-eligible",
      reasons: reasons.length ? reasons : [L.notSmall], benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // PMKSY (micro-irrigation) — irrigated land or any land
  {
    let score = 25; const reasons: string[] = [];
    if (p.landType === "irrigated") { score += 45; reasons.push(L.irrigated); }
    else if (p.landType === "dryland") { score += 30; reasons.push(L.dryland); }
    else reasons.push(L.noIrrigation);
    if (land > 1) score += 15;
    if (inc !== "low") { score += 10; }
    const m = meta("pmksy");
    results.push({ id: "pmksy", emoji: schemeMeta["pmksy"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(94, score), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons, benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // SMAM — large/medium farmers
  {
    let score = 10; const reasons: string[] = [];
    const cat = p.farmerCategory;
    if (cat === "large") { score += 50; reasons.push(L.landOver5); }
    else if (cat === "medium") { score += 30; reasons.push(L.landUnder5); }
    else if (cat === "small" || cat === "marginal") { score -= 10; }
    if (land >= 5) { score += 25; }
    else if (land >= 2) { score += 10; }
    if (inc === "high" || inc === "mid") { score += 15; reasons.push(L.incomeHigh); }
    if (bank) { score += 10; reasons.push(L.bank); }
    const m = meta("smam");
    results.push({ id: "smam", emoji: schemeMeta["smam"].emoji, name: m.name, benefit: m.benefit,
      match: Math.max(10, Math.min(93, score)), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons: reasons.length ? reasons : [L.notSmall], benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // NFSM — Pulses
  {
    let score = 10; const reasons: string[] = [];
    if (hasCrop(p, "pulse", "gram", "dal", "tur", "moong", "urad", "పప్పు", "శనగ", "दाल", "चना", "मूँग")) {
      score += 65; reasons.push(L.cropPulses);
    }
    if (land > 0) score += 15;
    const m = meta("nfsm-pulses");
    results.push({ id: "nfsm-pulses", emoji: schemeMeta["nfsm-pulses"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(95, score), status: score >= 70 ? "eligible" : score >= 40 ? "partial" : "not-eligible",
      reasons: reasons.length ? reasons : [L.notSmall], benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // Drought relief — rainfed/dryland
  {
    let score = 10; const reasons: string[] = [];
    if (p.landType === "rainfed") { score += 55; reasons.push(L.rainfed); }
    else if (p.landType === "dryland") { score += 60; reasons.push(L.dryland); }
    if (inc === "low") { score += 15; reasons.push(L.incomeLow); }
    if (land > 0) score += 10;
    const m = meta("drought-relief");
    results.push({ id: "drought-relief", emoji: schemeMeta["drought-relief"].emoji, name: m.name, benefit: m.benefit,
      match: Math.min(92, score), status: score >= 70 ? "eligible" : score >= 45 ? "partial" : "not-eligible",
      reasons: reasons.length ? reasons : [L.notSmall], benefitAmount: m.amount, requiredDocs: m.docs });
  }

  // Sort: eligible first by match, then partial, then not-eligible (top 6)
  const order = { "eligible": 0, "partial": 1, "not-eligible": 2 } as const;
  results.sort((a, b) => order[a.status] - order[b.status] || b.match - a.match);
  return results;
}
