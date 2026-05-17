import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { useI18n } from "@/lib/i18n";
import { MicInput } from "@/components/MicInput";
import { recommendSchemes, type FarmerProfile } from "@/lib/recommendations";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — KisanMitra AI" },
      { name: "description", content: "View recommended government schemes and manage your applications." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { t, lang } = useI18n();
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [profileLoaded, setProfileLoaded] = useState(false);
  const [generating, setGenerating] = useState(true);

  useEffect(() => {
    const load = () => {
      const stored = localStorage.getItem("farmerProfile");
      if (stored) {
        try { setProfile(JSON.parse(stored)); } catch {}
      } else {
        setProfile(null);
      }
      setProfileLoaded(true);
    };
    load();
    // Refresh recommendations when profile updates in another tab/page
    const onStorage = (e: StorageEvent) => {
      if (e.key === "farmerProfile" || e.key === "farmerProfileUpdatedAt") load();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const requiredOk = !!(profile && profile.name && profile.state && profile.landSize && profile.crops && profile.income && profile.farmerCategory);

  // Show loading animation while "AI" generates recommendations
  useEffect(() => {
    if (!profileLoaded || !requiredOk) return;
    setGenerating(true);
    const tid = setTimeout(() => setGenerating(false), 700);
    return () => clearTimeout(tid);
  }, [profileLoaded, requiredOk, lang, profile]);

  const recommendations = useMemo(() => requiredOk ? recommendSchemes(profile, lang) : [], [profile, lang, requiredOk]);

  const filtered = recommendations.filter(
    (s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.benefit.toLowerCase().includes(search.toLowerCase())
  );

  const statusBadge = (status: "eligible" | "partial" | "not-eligible") => {
    if (status === "eligible") return { label: t("eligible"), cls: "bg-primary/10 text-primary border-primary/30", icon: "✓" };
    if (status === "partial") return { label: t("partial"), cls: "bg-gold/20 text-foreground border-gold/40", icon: "◐" };
    return { label: t("notEligible"), cls: "bg-destructive/10 text-destructive border-destructive/30", icon: "✕" };
  };

  // Block UI: profile incomplete -> show CTA
  if (profileLoaded && !requiredOk) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10">
        <div className="bg-card rounded-2xl border border-border p-8 max-w-md w-full text-center shadow-sm">
          <span className="text-5xl block mb-3">👨‍🌾</span>
          <h2 className="text-xl font-bold text-foreground mb-2">{t("profileRequired")}</h2>
          <p className="text-sm text-muted-foreground mb-6">{t("profileRequiredDesc")}</p>
          <Link to="/profile" className="inline-block w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity">
            ✍️ {t("completeProfileBtn")} →
          </Link>
        </div>
      </div>
    );
  }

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
          {profile ? (
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">🌾 {profile.crops}</span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">📐 {profile.landSize} acres</span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">📍 {profile.state}</span>
              {profile.landType && <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">💧 {t(profile.landType as any)}</span>}
            </div>
          ) : (
            <div className="text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
              ⚠️ {t("noProfileWarn")}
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
        {generating ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3 py-4 text-sm text-primary font-semibold">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span>{t("generatingRecs")}</span>
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="bg-card rounded-xl border border-border p-4 animate-pulse">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded bg-muted" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 bg-muted rounded w-2/3" />
                    <div className="h-2 bg-muted rounded w-1/2" />
                    <div className="h-10 bg-muted/60 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
        <div className="space-y-3">
          {filtered.map((scheme) => {
            const badge = statusBadge(scheme.status);
            return (
              <Link
                key={scheme.id}
                to="/scheme/$schemeId"
                params={{ schemeId: scheme.id }}
                className="block bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{scheme.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-bold text-foreground text-sm">{scheme.name}</h4>
                      <span className="shrink-0 px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-bold">
                        {scheme.match}% {t("matchPct")}
                      </span>
                      <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full border font-bold ${badge.cls}`}>
                        {badge.icon} {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">💰 {scheme.benefitAmount}</p>

                    <div className="bg-muted/40 rounded-lg p-2.5 mb-2">
                      <p className="text-[11px] font-bold text-foreground/70 mb-1">🤖 {t("whyRecommended")}</p>
                      <ul className="space-y-0.5">
                        {scheme.reasons.slice(0, 3).map((r, i) => (
                          <li key={i} className="text-[11px] text-foreground/80 flex gap-1.5">
                            <span className="text-primary">✔</span><span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {scheme.requiredDocs.map((d, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">📄 {d}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">{t("noSchemes")}</p>
          )}
        </div>
        )}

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
