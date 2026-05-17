import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useI18n, langToBCP47 } from "@/lib/i18n";

// Minimal types for Web Speech API
type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: (e: any) => void;
  onerror: (e: any) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
};

export function VoiceAssistant() {
  const { lang, t } = useI18n();
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [supported, setSupported] = useState(true);
  const recogRef = useRef<SR | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const SRClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SRClass) {
      setSupported(false);
      return;
    }
    const r: SR = new SRClass();
    r.lang = langToBCP47[lang];
    r.continuous = false;
    r.interimResults = false;
    r.onresult = (e: any) => {
      const text = e.results[0][0].transcript as string;
      setTranscript(text);
      handleCommand(text.toLowerCase());
    };
    r.onerror = () => setListening(false);
    r.onend = () => setListening(false);
    recogRef.current = r;
  }, [lang]);

  const speak = (text: string) => {
    setResponse(text);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = langToBCP47[lang];
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const handleCommand = (cmd: string) => {
    const replies: Record<string, { match: RegExp; route: string; reply: Record<string, string> }> = {
      dashboard: {
        match: /(dashboard|డాష్|डैश|schemes|पथक|योजना|पथकाल)/i,
        route: "/dashboard",
        reply: {
          en: "Opening dashboard with your recommended schemes.",
          te: "మీ సిఫార్సు చేసిన పథకాలతో డాష్‌బోర్డ్ తెరుస్తోంది.",
          hi: "आपकी अनुशंसित योजनाओं के साथ डैशबोर्ड खोल रहा हूं.",
        },
      },
      profile: {
        match: /(profile|ప్రొఫైల్|प्रोफ़ाइल)/i,
        route: "/profile",
        reply: {
          en: "Opening your profile setup.",
          te: "మీ ప్రొఫైల్ తెరుస్తోంది.",
          hi: "आपकी प्रोफ़ाइल खोल रहा हूं.",
        },
      },
      documents: {
        match: /(document|पत्र|पत्रा|दस्तावेज़|upload)/i,
        route: "/documents",
        reply: {
          en: "Opening document upload page.",
          te: "పత్రాల పేజీ తెరుస్తోంది.",
          hi: "दस्तावेज़ पृष्ठ खोल रहा हूं.",
        },
      },
      tracking: {
        match: /(track|status|दरख|दरख़ास्त|आवेदन|స్థితి)/i,
        route: "/tracking",
        reply: {
          en: "Showing your application status.",
          te: "మీ దరఖాస్తు స్థితి చూపిస్తోంది.",
          hi: "आपकी आवेदन स्थिति दिखा रहा हूं.",
        },
      },
    };
    for (const k of Object.keys(replies)) {
      const r = replies[k];
      if (r.match.test(cmd)) {
        speak(r.reply[lang]);
        setTimeout(() => navigate({ to: r.route }), 800);
        return;
      }
    }
    const fallback = {
      en: "I heard: " + cmd + ". Try saying 'dashboard', 'profile', or 'tracking'.",
      te: "మీరు అన్నారు: " + cmd + ". 'డాష్‌బోర్డ్' లేదా 'ప్రొఫైల్' అని ప్రయత్నించండి.",
      hi: "आपने कहा: " + cmd + ". 'डैशबोर्ड' या 'प्रोफ़ाइल' आज़माएं.",
    }[lang];
    speak(fallback);
  };

  const toggle = () => {
    if (!supported || !recogRef.current) {
      alert("Voice recognition not supported in this browser. Please use Chrome.");
      return;
    }
    if (listening) {
      recogRef.current.stop();
      setListening(false);
    } else {
      setTranscript("");
      setResponse("");
      try {
        recogRef.current.lang = langToBCP47[lang];
        recogRef.current.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    }
  };

  return (
    <>
      {(transcript || response) && (
        <div className="fixed bottom-28 right-6 max-w-xs bg-card border border-border rounded-2xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-bottom-2">
          {transcript && (
            <p className="text-xs text-muted-foreground mb-1">🗣 {transcript}</p>
          )}
          {response && (
            <p className="text-sm text-foreground font-medium">🤖 {response}</p>
          )}
        </div>
      )}
      <button
        onClick={toggle}
        title={t("voiceTitle")}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full text-primary-foreground shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-all z-50 ${
          listening ? "bg-destructive animate-pulse" : "bg-primary"
        }`}
      >
        🎤
      </button>
      {listening && (
        <div className="fixed bottom-24 right-6 bg-destructive text-destructive-foreground text-xs px-3 py-1 rounded-full z-50 shadow">
          {t("listening")}
        </div>
      )}
    </>
  );
}
