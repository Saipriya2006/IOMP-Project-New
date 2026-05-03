import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AgriTech — AI-Powered Government Scheme Discovery" },
      { name: "description", content: "Discover government schemes for farmers with AI-powered recommendations and multilingual support." },
    ],
  }),
  component: HomePage,
});

const languages = [
  { code: "te", label: "తెలుగు", name: "Telugu" },
  { code: "hi", label: "हिन्दी", name: "Hindi" },
  { code: "en", label: "English", name: "English" },
];

function HomePage() {
  const [selectedLang, setSelectedLang] = useState("en");

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 bg-gradient-section">
      {/* Logo & Title */}
      <div className="text-center mb-10">
        <span className="text-6xl mb-4 block">🌾</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gradient-green mb-2">
          AgriTech
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
          AI-Powered Government Scheme Discovery Platform for Indian Farmers
        </p>
      </div>

      {/* Language Selection */}
      <div className="bg-card rounded-2xl border border-border shadow-sm p-6 w-full max-w-sm mb-6">
        <p className="text-sm font-semibold text-foreground mb-3 text-center">
          🌐 Select Your Language
        </p>
        <div className="grid grid-cols-3 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`rounded-xl py-3 px-2 text-center border-2 transition-all ${
                selectedLang === lang.code
                  ? "border-primary bg-primary/10 text-primary font-bold"
                  : "border-border bg-background text-muted-foreground hover:border-primary/40"
              }`}
            >
              <span className="block text-lg font-bold">{lang.label}</span>
              <span className="block text-xs mt-0.5">{lang.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-sm space-y-3">
        <Link
          to="/dashboard"
          className="block w-full text-center py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity"
        >
          🚀 Start / Login
        </Link>
        <Link
          to="/profile"
          className="block w-full text-center py-3.5 rounded-xl border-2 border-primary text-primary font-bold text-base hover:bg-primary/5 transition-colors"
        >
          📝 Register New Account
        </Link>
      </div>

      {/* Voice Assistant FAB */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-transform z-50"
        title="Voice Assistant"
      >
        🎤
      </button>

      {/* Quick Info */}
      <div className="mt-10 grid grid-cols-3 gap-4 text-center w-full max-w-sm">
        {[
          { icon: "👨‍🌾", label: "140M+ Farmers" },
          { icon: "📋", label: "100+ Schemes" },
          { icon: "🗣️", label: "Multilingual" },
        ].map((s) => (
          <div key={s.label} className="text-muted-foreground">
            <span className="text-2xl block">{s.icon}</span>
            <span className="text-xs mt-1 block">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
