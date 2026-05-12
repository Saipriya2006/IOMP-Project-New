import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/scheme/$schemeId")({
  head: () => ({
    meta: [
      { title: "Scheme Details — KisanMitra AI" },
      { name: "description", content: "View scheme details, eligibility, and apply." },
    ],
  }),
  component: SchemeDetailPage,
});

type SchemeContent = {
  name: string; benefit: string; description: string;
  eligibility: string[]; documents: string[]; aiReason: string;
};

const schemesData: Record<string, { emoji: string; i18n: Record<Lang, SchemeContent> }> = {
  "pm-kisan": {
    emoji: "💰",
    i18n: {
      en: {
        name: "PM-KISAN Samman Nidhi",
        benefit: "₹6,000/year in 3 installments directly to bank account",
        description: "Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all farmer families, payable in three equal installments of ₹2,000.",
        eligibility: ["Must be a land-holding farmer family", "Land used for agricultural purposes", "Family income below specified threshold", "Valid Aadhaar card", "Bank account linked to Aadhaar"],
        documents: ["Aadhaar Card", "Land Ownership Documents", "Bank Passbook", "State Domicile Certificate"],
        aiReason: "Based on your profile you meet ALL eligibility criteria for PM-KISAN.",
      },
      te: {
        name: "PM-కిసాన్ సమ్మాన్ నిధి",
        benefit: "సంవత్సరానికి ₹6,000 — 3 వాయిదాలలో నేరుగా బ్యాంక్ ఖాతాకు",
        description: "ప్రధానమంత్రి కిసాన్ సమ్మాన్ నిధి అన్ని రైతు కుటుంబాలకు సంవత్సరానికి ₹6,000 ఆదాయ మద్దతు అందిస్తుంది, ₹2,000 చొప్పున మూడు సమాన వాయిదాలలో చెల్లించబడుతుంది.",
        eligibility: ["భూమి ఉన్న రైతు కుటుంబం", "భూమి వ్యవసాయం కోసం ఉపయోగించబడాలి", "కుటుంబ ఆదాయం పరిమితి కంటే తక్కువ", "చెల్లుబాటు అయ్యే ఆధార్", "ఆధార్‌తో లింక్ చేసిన బ్యాంక్ ఖాతా"],
        documents: ["ఆధార్ కార్డ్", "భూమి యాజమాన్య పత్రాలు", "బ్యాంక్ పాస్‌బుక్", "నివాస ధృవీకరణ"],
        aiReason: "మీ ప్రొఫైల్ ప్రకారం మీరు PM-కిసాన్ యొక్క అన్ని అర్హత నియమాలు పూర్తి చేస్తున్నారు.",
      },
      hi: {
        name: "पीएम-किसान सम्मान निधि",
        benefit: "₹6,000/वर्ष — 3 किस्तों में सीधे बैंक खाते में",
        description: "प्रधानमंत्री किसान सम्मान निधि सभी किसान परिवारों को ₹6,000 प्रति वर्ष की आय सहायता प्रदान करती है, जो ₹2,000 की तीन समान किस्तों में देय है।",
        eligibility: ["भूमि वाला किसान परिवार", "ज़मीन कृषि उपयोग में हो", "परिवार की आय निर्धारित सीमा से कम", "वैध आधार कार्ड", "आधार से जुड़ा बैंक खाता"],
        documents: ["आधार कार्ड", "भूमि स्वामित्व दस्तावेज़", "बैंक पासबुक", "मूल निवास प्रमाण"],
        aiReason: "आपकी प्रोफ़ाइल के अनुसार आप पीएम-किसान की सभी पात्रता शर्तें पूरी करते हैं।",
      },
    },
  },
  "pmfby": {
    emoji: "🛡️",
    i18n: {
      en: {
        name: "PM Fasal Bima Yojana",
        benefit: "Crop insurance at 2% premium for Kharif, 1.5% for Rabi crops",
        description: "Comprehensive crop insurance against loss from natural calamities, pests, and diseases.",
        eligibility: ["All farmers including sharecroppers and tenant farmers", "Notified crops only", "Enroll before cut-off date"],
        documents: ["Aadhaar Card", "Land Records / Lease Agreement", "Bank Account Details", "Sowing Certificate"],
        aiReason: "Your crops are notified under PMFBY — you qualify for subsidized premium rates.",
      },
      te: {
        name: "PM ఫసల్ బీమా యోజన",
        benefit: "ఖరీఫ్‌కు 2%, రబీకి 1.5% ప్రీమియంతో పంట బీమా",
        description: "ప్రకృతి వైపరీత్యాలు, తెగుళ్లు, వ్యాధుల నుండి పంట నష్టానికి సమగ్ర బీమా రక్షణ.",
        eligibility: ["అన్ని రైతులు — కౌలుదారులతో సహా", "నోటిఫై చేసిన పంటలు మాత్రమే", "గడువుకు ముందు నమోదు"],
        documents: ["ఆధార్ కార్డ్", "భూమి రికార్డులు / కౌలు ఒప్పందం", "బ్యాంక్ ఖాతా వివరాలు", "విత్తన ధృవీకరణ"],
        aiReason: "మీ పంటలు PMFBY కింద నోటిఫై చేయబడ్డాయి — సబ్సిడీ ప్రీమియంకు అర్హులు.",
      },
      hi: {
        name: "पीएम फसल बीमा योजना",
        benefit: "खरीफ के लिए 2%, रबी के लिए 1.5% प्रीमियम पर फसल बीमा",
        description: "प्राकृतिक आपदा, कीट और बीमारियों से फसल हानि के विरुद्ध व्यापक बीमा कवरेज।",
        eligibility: ["सभी किसान — बटाईदार सहित", "केवल अधिसूचित फसलें", "अंतिम तिथि से पहले नामांकन"],
        documents: ["आधार कार्ड", "भूमि अभिलेख / पट्टा अनुबंध", "बैंक खाता विवरण", "बुवाई प्रमाण"],
        aiReason: "आपकी फसलें PMFBY के तहत अधिसूचित हैं — आप सब्सिडी प्रीमियम के लिए पात्र हैं।",
      },
    },
  },
  "kcc": {
    emoji: "💳",
    i18n: {
      en: {
        name: "Kisan Credit Card",
        benefit: "Short-term credit at 4% interest up to ₹3 Lakhs",
        description: "Affordable credit for agricultural needs — inputs, post-harvest expenses, farm assets.",
        eligibility: ["All farmers — owner cultivators", "Tenant farmers, oral lessees, sharecroppers", "SHGs and JLGs"],
        documents: ["Aadhaar Card", "Land Documents", "Passport Size Photos", "Bank Application Form"],
        aiReason: "Based on your land holding, you are eligible for KCC.",
      },
      te: {
        name: "కిసాన్ క్రెడిట్ కార్డ్",
        benefit: "₹3 లక్షల వరకు 4% వడ్డీతో స్వల్పకాలిక రుణం",
        description: "వ్యవసాయ అవసరాలకు సరసమైన రుణం — పెట్టుబడులు, పంట అనంతర ఖర్చులు, ఆస్తులు.",
        eligibility: ["అన్ని రైతులు — యజమాని సాగుదారులు", "కౌలు రైతులు, పంచుదారులు", "SHG మరియు JLG"],
        documents: ["ఆధార్ కార్డ్", "భూమి పత్రాలు", "పాస్‌పోర్ట్ సైజ్ ఫొటోలు", "బ్యాంక్ దరఖాస్తు ఫారం"],
        aiReason: "మీ భూమి ప్రకారం మీరు KCC కు అర్హులు.",
      },
      hi: {
        name: "किसान क्रेडिट कार्ड",
        benefit: "₹3 लाख तक 4% ब्याज पर अल्पकालिक ऋण",
        description: "कृषि आवश्यकताओं के लिए सस्ता ऋण — इनपुट, फसल पश्चात व्यय, कृषि संपत्ति।",
        eligibility: ["सभी किसान — मालिक काश्तकार", "बटाईदार किसान, मौखिक पट्टेदार", "SHG और JLG"],
        documents: ["आधार कार्ड", "भूमि दस्तावेज़", "पासपोर्ट साइज़ फ़ोटो", "बैंक आवेदन फ़ॉर्म"],
        aiReason: "आपकी ज़मीन के आधार पर आप KCC के लिए पात्र हैं।",
      },
    },
  },
  "soil-health": {
    emoji: "🧪",
    i18n: {
      en: {
        name: "Soil Health Card Scheme",
        benefit: "Free soil testing with fertilizer recommendations",
        description: "Government issues Soil Health Cards every 2 years with crop-wise recommendations.",
        eligibility: ["All farmers across India", "No income or land restrictions"],
        documents: ["Aadhaar Card", "Land Details"],
        aiReason: "All farmers are eligible. Soil data can improve your yield significantly.",
      },
      te: {
        name: "నేల ఆరోగ్య కార్డ్ పథకం",
        benefit: "ఉచిత నేల పరీక్ష మరియు ఎరువుల సిఫార్సులు",
        description: "ప్రతి 2 సంవత్సరాలకు పంట వారీగా సిఫార్సులతో నేల ఆరోగ్య కార్డులు.",
        eligibility: ["భారతదేశం అంతటా అన్ని రైతులు", "ఆదాయ లేదా భూమి పరిమితులు లేవు"],
        documents: ["ఆధార్ కార్డ్", "భూమి వివరాలు"],
        aiReason: "అన్ని రైతులు అర్హులు. నేల డేటా మీ దిగుబడిని మెరుగుపరుస్తుంది.",
      },
      hi: {
        name: "मृदा स्वास्थ्य कार्ड योजना",
        benefit: "मुफ़्त मृदा परीक्षण और उर्वरक सिफ़ारिशें",
        description: "हर 2 साल में फसल-वार सिफ़ारिशों के साथ मृदा स्वास्थ्य कार्ड।",
        eligibility: ["भारत के सभी किसान", "कोई आय या भूमि प्रतिबंध नहीं"],
        documents: ["आधार कार्ड", "भूमि विवरण"],
        aiReason: "सभी किसान पात्र हैं। मृदा डेटा आपकी उपज बढ़ा सकता है।",
      },
    },
  },
  "mksp": {
    emoji: "👩‍🌾",
    i18n: {
      en: {
        name: "Mahila Kisan Sashaktikaran Pariyojana",
        benefit: "Training and resources for women in agriculture",
        description: "Empowering women in agriculture through sustainable practices and resources.",
        eligibility: ["Women farmers or women-headed households", "SHG members under NRLM", "Priority to small/marginal women farmers"],
        documents: ["Aadhaar Card", "SHG Membership Proof", "Land Documents"],
        aiReason: "If a woman in your family farms, she may qualify for training and support.",
      },
      te: {
        name: "మహిళా కిసాన్ సశక్తీకరణ పరియోజన",
        benefit: "వ్యవసాయంలో మహిళలకు శిక్షణ మరియు వనరులు",
        description: "స్థిరమైన పద్ధతులు మరియు వనరుల ద్వారా వ్యవసాయంలో మహిళల సాధికారత.",
        eligibility: ["మహిళా రైతులు లేదా మహిళా-నేతృత్వ కుటుంబాలు", "NRLM కింద SHG సభ్యులు", "చిన్న/సన్నకారు మహిళా రైతులకు ప్రాధాన్యత"],
        documents: ["ఆధార్ కార్డ్", "SHG సభ్యత్వ ధృవీకరణ", "భూమి పత్రాలు"],
        aiReason: "మీ కుటుంబంలోని మహిళ వ్యవసాయం చేస్తే, శిక్షణకు అర్హత ఉండవచ్చు.",
      },
      hi: {
        name: "महिला किसान सशक्तिकरण परियोजना",
        benefit: "कृषि में महिलाओं के लिए प्रशिक्षण और संसाधन",
        description: "टिकाऊ प्रथाओं एवं संसाधनों के माध्यम से कृषि में महिलाओं का सशक्तिकरण।",
        eligibility: ["महिला किसान या महिला-नेतृत्व वाले परिवार", "NRLM के तहत SHG सदस्य", "छोटी/सीमांत महिला किसानों को प्राथमिकता"],
        documents: ["आधार कार्ड", "SHG सदस्यता प्रमाण", "भूमि दस्तावेज़"],
        aiReason: "यदि आपके परिवार में कोई महिला खेती करती है, तो वह प्रशिक्षण के लिए पात्र हो सकती है।",
      },
    },
  },
};

function SchemeDetailPage() {
  const { schemeId } = Route.useParams();
  const { lang, t } = useI18n();
  const entry = schemesData[schemeId];

  if (!entry) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="text-center">
          <span className="text-5xl block mb-4">❓</span>
          <h2 className="text-xl font-bold text-foreground mb-2">{t("schemeNotFound")}</h2>
          <Link to="/dashboard" className="text-primary font-semibold hover:underline">{t("backDash")}</Link>
        </div>
      </div>
    );
  }

  const scheme = entry.i18n[lang];

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-sm text-primary font-semibold hover:underline mb-4 inline-block">
          {t("backDash")}
        </Link>

        <div className="bg-card rounded-2xl border border-border p-6 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{entry.emoji}</span>
            <h1 className="text-xl font-bold text-foreground">{scheme.name}</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-4">{scheme.description}</p>
          <div className="bg-primary/5 rounded-lg px-4 py-3 border border-primary/20">
            <p className="text-sm font-bold text-primary">💰 {t("benefits")}</p>
            <p className="text-sm text-foreground mt-1">{scheme.benefit}</p>
          </div>
        </div>

        <div className="bg-card rounded-2xl border-2 border-primary/30 p-5 mb-4">
          <p className="text-sm font-bold text-primary mb-2">🤖 {t("aiAnalysis")}</p>
          <p className="text-sm text-foreground leading-relaxed">{scheme.aiReason}</p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-5 mb-4">
          <h3 className="font-bold text-foreground mb-3">✅ {t("eligibilityTitle")}</h3>
          <ul className="space-y-2">
            {scheme.eligibility.map((e, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary mt-0.5">✔</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <h3 className="font-bold text-foreground mb-3">📄 {t("requiredDocs")}</h3>
          <ul className="space-y-2">
            {scheme.documents.map((d, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-muted-foreground">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to="/documents"
          className="block w-full text-center py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity"
        >
          📝 {t("applyNow")}
        </Link>
      </div>
    </div>
  );
}
