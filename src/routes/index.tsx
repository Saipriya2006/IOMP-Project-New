import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KisanMitra AI — AI-Powered Government Scheme Discovery" },
      { name: "description", content: "Discover government schemes for farmers with AI recommendations, voice assistant, and multilingual support." },
    ],
  }),
  component: HomePage,
});

const languages = [
  { code: "te" as const, label: "తెలుగు", name: "Telugu", example: "నాకు అర్హత ఉన్న పథకాలు చెప్పు" },
  { code: "hi" as const, label: "हिन्दी", name: "Hindi", example: "मेरे लिए योग्य योजनाएं बताओ" },
  { code: "en" as const, label: "English", name: "English", example: "Show schemes for me" },
];

function HomePage() {
  const { lang, setLang, t } = useI18n();
  const current = languages.find((l) => l.code === lang) ?? languages[2];

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4 bg-gradient-section">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          <div className="text-center md:text-left">
            <span className="inline-block text-5xl md:text-6xl mb-4">🌾</span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-gradient-green mb-3">
              {t("brand")}
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto md:mx-0">
              {t("tagline")}
            </p>
          </div>
          <div className="flex justify-center text-[10rem] md:text-[14rem] leading-none select-none">
            <span aria-hidden>👨‍🌾📱</span>
          </div>
        </div>

        {/* Language Selection */}
        <div className="bg-card rounded-2xl border border-border shadow-sm p-6 max-w-md mx-auto mb-6">
          <p className="text-sm font-semibold text-foreground mb-3 text-center">
            🌐 {t("selectLang")}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`rounded-xl py-3 px-2 text-center border-2 transition-all ${
                  lang === l.code
                    ? "border-primary bg-primary/10 text-primary font-bold"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40"
                }`}
              >
                <span className="block text-lg font-bold">{l.label}</span>
                <span className="block text-xs mt-0.5">{l.name}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-center text-muted-foreground mt-3 italic">
            🎤 "{current.example}"
          </p>
        </div>

        {/* Action Buttons */}
        <div className="max-w-md mx-auto space-y-3">
          <Link
            to="/dashboard"
            className="block w-full text-center py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity"
          >
            🚀 {t("start")}
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/dashboard"
              className="block text-center py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
            >
              🔑 {t("login")}
            </Link>
            <Link
              to="/profile"
              className="block text-center py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
            >
              📝 {t("register")}
            </Link>
          </div>
        </div>

        {/* Voice hint */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          🎤 {t("voiceHint")}
        </p>

        {/* Quick Info */}
        <div className="mt-12 grid grid-cols-3 gap-4 text-center max-w-md mx-auto">
          {[
            { icon: "👨‍🌾", label: "140M+ Farmers" },
            { icon: "📋", label: "100+ Schemes" },
            { icon: "🗣️", label: "3 Languages" },
          ].map((s) => (
            <div key={s.label} className="text-muted-foreground">
              <span className="text-2xl block">{s.icon}</span>
              <span className="text-xs mt-1 block">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
