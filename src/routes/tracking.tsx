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

type Stage = "applied" | "verify" | "decision" | "payment";

type AppItem = {
  id: string;
  scheme: string;
  emoji: string;
  date: string;
  status: "approved" | "pending" | "rejected";
  note: string;
  rejectionReason?: string;
  stage: Stage; // furthest reached
  installments?: { total: number; completed: number; nextDate: string; received: string; amountPer: string };
};

const appsByLang: Record<Lang, AppItem[]> = {
  en: [
    { id: "APP-2026-001", scheme: "PM-KISAN Samman Nidhi", emoji: "💰", date: "2026-04-15", status: "approved", note: "₹2,000 credited on 01-May-2026", stage: "payment",
      installments: { total: 3, completed: 1, nextDate: "2026-08-01", received: "₹2,000", amountPer: "₹2,000" } },
    { id: "APP-2026-002", scheme: "PM Fasal Bima Yojana", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "Under review — expected 7 days", stage: "verify" },
    { id: "APP-2026-003", scheme: "Kisan Credit Card", emoji: "💳", date: "2026-04-25", status: "pending", note: "Document verification in progress", stage: "verify" },
    { id: "APP-2026-004", scheme: "Soil Health Card", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "Application closed", rejectionReason: "Aadhaar mismatch with land records", stage: "decision" },
    { id: "APP-2026-005", scheme: "Sub-Mission on Agricultural Mechanization", emoji: "🚜", date: "2026-02-18", status: "rejected", note: "Application closed", rejectionReason: "Income exceeds eligibility limit", stage: "decision" },
  ],
  te: [
    { id: "APP-2026-001", scheme: "PM-కిసాన్ సమ్మాన్ నిధి", emoji: "💰", date: "2026-04-15", status: "approved", note: "01-మే-2026న ₹2,000 జమ", stage: "payment",
      installments: { total: 3, completed: 1, nextDate: "2026-08-01", received: "₹2,000", amountPer: "₹2,000" } },
    { id: "APP-2026-002", scheme: "PM ఫసల్ బీమా యోజన", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "సమీక్షలో ఉంది — 7 రోజులలో", stage: "verify" },
    { id: "APP-2026-003", scheme: "కిసాన్ క్రెడిట్ కార్డ్", emoji: "💳", date: "2026-04-25", status: "pending", note: "పత్రాల ధృవీకరణ జరుగుతోంది", stage: "verify" },
    { id: "APP-2026-004", scheme: "నేల ఆరోగ్య కార్డ్", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "దరఖాస్తు మూసివేయబడింది", rejectionReason: "ఆధార్ — భూమి రికార్డులు సరిపోలడం లేదు", stage: "decision" },
    { id: "APP-2026-005", scheme: "వ్యవసాయ యాంత్రీకరణ ఉప-మిషన్", emoji: "🚜", date: "2026-02-18", status: "rejected", note: "దరఖాస్తు మూసివేయబడింది", rejectionReason: "ఆదాయం అర్హత పరిమితిని మించింది", stage: "decision" },
  ],
  hi: [
    { id: "APP-2026-001", scheme: "पीएम-किसान सम्मान निधि", emoji: "💰", date: "2026-04-15", status: "approved", note: "01-मई-2026 को ₹2,000 जमा", stage: "payment",
      installments: { total: 3, completed: 1, nextDate: "2026-08-01", received: "₹2,000", amountPer: "₹2,000" } },
    { id: "APP-2026-002", scheme: "पीएम फसल बीमा योजना", emoji: "🛡️", date: "2026-04-20", status: "pending", note: "समीक्षा में — 7 दिनों में", stage: "verify" },
    { id: "APP-2026-003", scheme: "किसान क्रेडिट कार्ड", emoji: "💳", date: "2026-04-25", status: "pending", note: "दस्तावेज़ सत्यापन जारी है", stage: "verify" },
    { id: "APP-2026-004", scheme: "मृदा स्वास्थ्य कार्ड", emoji: "🧪", date: "2026-03-10", status: "rejected", note: "आवेदन बंद", rejectionReason: "आधार और भूमि अभिलेख में बेमेल", stage: "decision" },
    { id: "APP-2026-005", scheme: "कृषि यंत्रीकरण उप-मिशन", emoji: "🚜", date: "2026-02-18", status: "rejected", note: "आवेदन बंद", rejectionReason: "आय पात्रता सीमा से अधिक", stage: "decision" },
  ],
};

const STAGES: Stage[] = ["applied", "verify", "decision", "payment"];

function TrackingPage() {
  const { t, lang } = useI18n();
  const applications = appsByLang[lang];

  const cfg = {
    approved: { label: t("approved"), badge: "bg-primary/10 text-primary border-primary/30", dot: "bg-primary", icon: "✅" },
    pending: { label: t("pending"), badge: "bg-gold/20 text-foreground border-gold/40", dot: "bg-gold", icon: "⏳" },
    rejected: { label: t("rejected"), badge: "bg-destructive/10 text-destructive border-destructive/30", dot: "bg-destructive", icon: "❌" },
  };

  const stageLabel = (s: Stage) =>
    s === "applied" ? t("stApplied") : s === "verify" ? t("stVerify") : s === "decision" ? t("stDecision") : t("stPayment");

  const stageIndex = (s: Stage) => STAGES.indexOf(s);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-2xl mx-auto">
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

        <div className="space-y-4">
          {applications.map((app) => {
            const sc = cfg[app.status];
            const reachedIdx = stageIndex(app.stage);
            const finalIsRejected = app.status === "rejected";

            return (
              <div
                key={app.id}
                className={`bg-card rounded-xl border-l-4 border border-border p-4 ${
                  app.status === "approved" ? "border-l-primary" :
                  app.status === "pending" ? "border-l-gold" : "border-l-destructive"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{app.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="font-bold text-foreground text-sm">{app.scheme}</h4>
                      <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full border font-bold ${sc.badge}`}>
                        {sc.icon} {sc.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">ID: {app.id} • {t("appliedOn")}: {app.date}</p>
                    <p className="text-xs text-foreground/80">{app.note}</p>

                    {/* Rejection reason */}
                    {finalIsRejected && app.rejectionReason && (
                      <div className="mt-2 bg-destructive/10 border border-destructive/20 rounded-lg px-3 py-2">
                        <p className="text-xs font-bold text-destructive">❌ {t("rejectionReason")}:</p>
                        <p className="text-xs text-destructive/90 mt-0.5">{app.rejectionReason}</p>
                      </div>
                    )}

                    {/* Timeline */}
                    <div className="mt-4">
                      <p className="text-[11px] font-bold text-foreground/70 mb-2">📍 {t("timelineTitle")}</p>
                      <div className="flex items-center">
                        {STAGES.map((s, i) => {
                          const reached = i <= reachedIdx;
                          const isRejStage = finalIsRejected && i === reachedIdx;
                          const color = isRejStage ? "bg-destructive text-destructive-foreground"
                            : reached ? (app.status === "approved" ? "bg-primary text-primary-foreground" : "bg-gold text-foreground")
                            : "bg-muted text-muted-foreground";
                          const lineColor = i < reachedIdx
                            ? (finalIsRejected ? "bg-destructive/50" : app.status === "approved" ? "bg-primary/60" : "bg-gold/60")
                            : "bg-muted";
                          return (
                            <div key={s} className="flex items-center flex-1 last:flex-none">
                              <div className="flex flex-col items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${color}`}>
                                  {reached ? (isRejStage ? "✕" : "✓") : i + 1}
                                </div>
                                <span className="text-[9px] text-muted-foreground mt-1 text-center w-14 leading-tight">{stageLabel(s)}</span>
                              </div>
                              {i < STAGES.length - 1 && <div className={`h-0.5 flex-1 mx-1 mb-4 ${lineColor}`} />}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Installments */}
                    {app.status === "approved" && app.installments && (
                      <div className="mt-4 bg-primary/5 border border-primary/20 rounded-lg p-3">
                        <p className="text-xs font-bold text-primary mb-2">💸 {t("installmentsTitle")}</p>
                        <div className="grid grid-cols-3 gap-2 text-center mb-2">
                          <div className="bg-card rounded p-2">
                            <p className="text-base font-bold text-foreground">{app.installments.total}</p>
                            <p className="text-[10px] text-muted-foreground">{t("totalInstallments")}</p>
                          </div>
                          <div className="bg-card rounded p-2">
                            <p className="text-base font-bold text-primary">{app.installments.completed}</p>
                            <p className="text-[10px] text-muted-foreground">{t("completedInst")}</p>
                          </div>
                          <div className="bg-card rounded p-2">
                            <p className="text-base font-bold text-foreground">{app.installments.total - app.installments.completed}</p>
                            <p className="text-[10px] text-muted-foreground">{t("pendingInst")}</p>
                          </div>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-2">
                          <div className="h-full bg-primary" style={{ width: `${(app.installments.completed / app.installments.total) * 100}%` }} />
                        </div>
                        <div className="flex justify-between text-[11px]">
                          <span className="text-muted-foreground">📅 {t("nextInstallment")}: <strong className="text-foreground">{app.installments.nextDate}</strong></span>
                          <span className="text-muted-foreground">💰 {t("amountReceived")}: <strong className="text-primary">{app.installments.received}</strong></span>
                        </div>
                      </div>
                    )}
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
