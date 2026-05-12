import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Application Tracking — KisanMitra AI" },
      { name: "description", content: "Track status of your government scheme applications." },
    ],
  }),
  component: TrackingPage,
});

const appsByLang: Record<Lang, { id: string; scheme: string; emoji: string; date: string; status: "approved" | "pending" | "rejected"; note: string }[]> = {
  en: [
    { id: "APP-2026-001", scheme: "PM-KISAN Samman Nidhi", emoji: "💰", date: "2026-04-15", status: "approved", note: "₹2,000 credited on 01-May-2026" },
    { id: "APP-2026-002", scheme: "PM Fasal Bima Yojana", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "Under review — expected 7 days" },
    { id: "APP-2026-003", scheme: "Kisan Credit Card", emoji: "💳", date: "2026-04-25", status: "pending", note: "Document verification in progress" },
    { id: "APP-2026-004", scheme: "Soil Health Card", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "Incomplete land records" },
  ],
  te: [
    { id: "APP-2026-001", scheme: "PM-కిసాన్ సమ్మాన్ నిధి", emoji: "💰", date: "2026-04-15", status: "approved", note: "01-మే-2026న ₹2,000 జమ చేయబడింది" },
    { id: "APP-2026-002", scheme: "PM ఫసల్ బీమా యోజన", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "సమీక్షలో ఉంది — 7 రోజులలో అంచనా" },
    { id: "APP-2026-003", scheme: "కిసాన్ క్రెడిట్ కార్డ్", emoji: "💳", date: "2026-04-25", status: "pending", note: "పత్రాల ధృవీకరణ జరుగుతోంది" },
    { id: "APP-2026-004", scheme: "నేల ఆరోగ్య కార్డ్", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "అసంపూర్ణ భూమి రికార్డులు" },
  ],
  hi: [
    { id: "APP-2026-001", scheme: "पीएम-किसान सम्मान निधि", emoji: "💰", date: "2026-04-15", status: "approved", note: "01-मई-2026 को ₹2,000 जमा" },
    { id: "APP-2026-002", scheme: "पीएम फसल बीमा योजना", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "समीक्षा में — 7 दिनों में अपेक्षित" },
    { id: "APP-2026-003", scheme: "किसान क्रेडिट कार्ड", emoji: "💳", date: "2026-04-25", status: "pending", note: "दस्तावेज़ सत्यापन जारी है" },
    { id: "APP-2026-004", scheme: "मृदा स्वास्थ्य कार्ड", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "अपूर्ण भूमि अभिलेख" },
  ],
};

function TrackingPage() {
  const { t, lang } = useI18n();
  const applications = appsByLang[lang];
  const cfg = {
    approved: { label: t("approved"), color: "bg-primary/10 text-primary", icon: "✅" },
    pending: { label: t("pending"), color: "bg-gold/20 text-foreground", icon: "⏳" },
    rejected: { label: t("rejected"), color: "bg-destructive/10 text-destructive", icon: "❌" },
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">📊</span>
          <h1 className="text-2xl font-bold text-gradient-green">{t("appTracking")}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t("appTrackingSub")}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {(["approved","pending","rejected"] as const).map((s) => (
            <div key={s} className="bg-card rounded-xl border border-border p-3 text-center">
              <span className="text-lg block">{cfg[s].icon}</span>
              <p className="text-2xl font-bold text-foreground">{applications.filter((a) => a.status === s).length}</p>
              <p className="text-xs text-muted-foreground">{cfg[s].label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {applications.map((app) => {
            const sc = cfg[app.status];
            return (
              <div key={app.id} className="bg-card rounded-xl border border-border p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{app.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-foreground text-sm truncate">{app.scheme}</h4>
                      <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full font-bold ${sc.color}`}>
                        {sc.icon} {sc.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">ID: {app.id} • {t("appliedOn")}: {app.date}</p>
                    <p className="text-xs text-foreground/80">{app.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Link to="/dashboard" className="block text-center text-sm text-primary font-semibold hover:underline mt-6">
          ← {t("backDashboard")}
        </Link>
      </div>
    </div>
  );
}
