import { useRef, useState } from "react";
import { useI18n, langToBCP47 } from "@/lib/i18n";

type Props = {
  onResult: (text: string) => void;
  className?: string;
};

export function MicInput({ onResult, className = "" }: Props) {
  const { lang, t } = useI18n();
  const [listening, setListening] = useState(false);
  const recogRef = useRef<any>(null);

  const start = () => {
    if (typeof window === "undefined") return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      alert("Voice input not supported. Please use Chrome.");
      return;
    }
    if (listening) {
      recogRef.current?.stop();
      setListening(false);
      return;
    }
    const r = new SR();
    r.lang = langToBCP47[lang];
    r.continuous = false;
    r.interimResults = false;
    r.onresult = (e: any) => {
      const text = e.results[0][0].transcript;
      onResult(text);
    };
    r.onend = () => setListening(false);
    r.onerror = () => setListening(false);
    recogRef.current = r;
    try {
      r.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  return (
    <button
      type="button"
      onClick={start}
      title={t("micFill")}
      className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
        listening ? "bg-destructive text-destructive-foreground animate-pulse" : "bg-primary/10 text-primary hover:bg-primary/20"
      } ${className}`}
    >
      🎤
    </button>
  );
}
