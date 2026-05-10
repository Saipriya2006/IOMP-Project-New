import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import { MicInput } from "@/components/MicInput";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — KisanMitra AI" },
      { name: "description", content: "View recommended government schemes and manage your applications." },
    ],
  }),
  component: DashboardPage,
});

const sampleSchemes = [
  { id: "pm-kisan", name: "PM-KISAN Samman Nidhi", benefit: "₹6,000/year direct transfer", match: 95, emoji: "💰" },
  { id: "pmfby", name: "PM Fasal Bima Yojana", benefit: "Crop insurance at low premium", match: 88, emoji: "🛡️" },
  { id: "kcc", name: "Kisan Credit Card", benefit: "Low-interest farm loans up to ₹3L", match: 82, emoji: "💳" },
  { id: "soil-health", name: "Soil Health Card Scheme", benefit: "Free soil testing & recommendations", match: 75, emoji: "🧪" },
  { id: "mksp", name: "Mahila Kisan Sashaktikaran", benefit: "Training & resources for women farmers", match: 60, emoji: "👩‍🌾" },
];

function DashboardPage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("farmerProfile");
    if (stored) {
      try { setProfile(JSON.parse(stored)); } catch {}
    }
  }, []);

  const filtered = sampleSchemes.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.benefit.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">👨‍🌾</div>
            <div>
              <h2 className="font-bold text-foreground text-lg">
                {t("welcome")}, {profile?.name || t("farmer")} 🙏
              </h2>
              <p className="text-sm text-muted-foreground">
                {profile ? `${profile.village}, ${profile.district}` : t("completeProfile")}
              </p>
            </div>
            <Link to="/profile" className="ml-auto text-xs text-primary font-semibold hover:underline">
              {t("editProfile")}
            </Link>
          </div>
          {profile && (
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">🌾 {profile.crops}</span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">📐 {profile.landSize} acres</span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">📍 {profile.state}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("searchSchemes")}
              className="w-full rounded-xl border border-input bg-card pl-10 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <MicInput onResult={(v) => setSearch(v)} className="!w-12 !h-12" />
        </div>

        <h3 className="text-lg font-bold text-foreground mb-4">✅ {t("recommended")}</h3>
        <div className="space-y-3">
          {filtered.map((scheme) => (
            <Link
              key={scheme.id}
              to="/scheme/$schemeId"
              params={{ schemeId: scheme.id }}
              className="block bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{scheme.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-foreground text-sm truncate">{scheme.name}</h4>
                    <span className="shrink-0 px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-bold">
                      {scheme.match}% {t("matchPct")}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{scheme.benefit}</p>
                </div>
                <span className="text-muted-foreground text-lg shrink-0">→</span>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">{t("noSchemes")}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mt-8">
          <Link to="/documents" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md transition-shadow">
            <span className="text-2xl block mb-1">📄</span>
            <span className="text-xs font-semibold text-foreground">{t("quickUpload")}</span>
          </Link>
          <Link to="/tracking" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md transition-shadow">
            <span className="text-2xl block mb-1">📊</span>
            <span className="text-xs font-semibold text-foreground">{t("quickTrack")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
