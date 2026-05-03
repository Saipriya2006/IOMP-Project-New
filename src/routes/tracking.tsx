import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Application Tracking — AgriTech" },
      { name: "description", content: "Track status of your government scheme applications." },
    ],
  }),
  component: TrackingPage,
});

const applications = [
  {
    id: "APP-2026-001",
    scheme: "PM-KISAN Samman Nidhi",
    emoji: "💰",
    date: "2026-04-15",
    status: "approved" as const,
    note: "₹2,000 credited to your bank account on 01-May-2026",
  },
  {
    id: "APP-2026-002",
    scheme: "PM Fasal Bima Yojana",
    emoji: "🛡️",
    date: "2026-04-20",
    status: "pending" as const,
    note: "Application under review — expected response in 7 days",
  },
  {
    id: "APP-2026-003",
    scheme: "Kisan Credit Card",
    emoji: "💳",
    date: "2026-04-25",
    status: "pending" as const,
    note: "Document verification in progress",
  },
  {
    id: "APP-2026-004",
    scheme: "Soil Health Card",
    emoji: "🧪",
    date: "2026-03-10",
    status: "rejected" as const,
    note: "Incomplete land records — please re-upload correct documents",
  },
];

const statusConfig = {
  approved: { label: "Approved", color: "bg-primary/10 text-primary", icon: "✅" },
  pending: { label: "Pending", color: "bg-gold/20 text-foreground", icon: "⏳" },
  rejected: { label: "Rejected", color: "bg-destructive/10 text-destructive", icon: "❌" },
};

function TrackingPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">📊</span>
          <h1 className="text-2xl font-bold text-gradient-green">Application Tracking</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track all your scheme applications — no need to visit offices
          </p>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { label: "Approved", count: applications.filter((a) => a.status === "approved").length, icon: "✅" },
            { label: "Pending", count: applications.filter((a) => a.status === "pending").length, icon: "⏳" },
            { label: "Rejected", count: applications.filter((a) => a.status === "rejected").length, icon: "❌" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-xl border border-border p-3 text-center">
              <span className="text-lg block">{s.icon}</span>
              <p className="text-2xl font-bold text-foreground">{s.count}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Applications */}
        <div className="space-y-3">
          {applications.map((app) => {
            const sc = statusConfig[app.status];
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
                    <p className="text-xs text-muted-foreground mb-1">ID: {app.id} • Applied: {app.date}</p>
                    <p className="text-xs text-foreground/80">{app.note}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Link
          to="/dashboard"
          className="block text-center text-sm text-primary font-semibold hover:underline mt-6"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
