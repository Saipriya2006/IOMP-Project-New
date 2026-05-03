import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — AgriTech" },
      { name: "description", content: "View recommended government schemes and manage your applications." },
    ],
  }),
  component: DashboardPage,
});

const sampleSchemes = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    benefit: "₹6,000/year direct transfer",
    match: 95,
    emoji: "💰",
    reason: "You own less than 5 acres of agricultural land and your income is below ₹2L/year.",
  },
  {
    id: "pmfby",
    name: "PM Fasal Bima Yojana",
    benefit: "Crop insurance at low premium",
    match: 88,
    emoji: "🛡️",
    reason: "You grow rice and cotton which are eligible crops under this scheme.",
  },
  {
    id: "kcc",
    name: "Kisan Credit Card",
    benefit: "Low-interest farm loans up to ₹3L",
    match: 82,
    emoji: "💳",
    reason: "Small and marginal farmers with cultivable land qualify for KCC.",
  },
  {
    id: "soil-health",
    name: "Soil Health Card Scheme",
    benefit: "Free soil testing & recommendations",
    match: 75,
    emoji: "🧪",
    reason: "All farmers are eligible. Helps optimize fertilizer use for your crops.",
  },
  {
    id: "mksp",
    name: "Mahila Kisan Sashaktikaran",
    benefit: "Training & resources for women farmers",
    match: 60,
    emoji: "👩‍🌾",
    reason: "Available for women farmers in rural areas to improve agricultural practices.",
  },
];

function DashboardPage() {
  const [search, setSearch] = useState("");
  const [profile, setProfile] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("farmerProfile");
    if (stored) {
      try {
        setProfile(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const filtered = sampleSchemes.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.benefit.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Profile Summary */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-2xl">
              👨‍🌾
            </div>
            <div>
              <h2 className="font-bold text-foreground text-lg">
                {profile?.name || "Farmer"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {profile ? `${profile.village}, ${profile.district}` : "Complete your profile for better recommendations"}
              </p>
            </div>
            <Link to="/profile" className="ml-auto text-xs text-primary font-semibold hover:underline">
              Edit Profile
            </Link>
          </div>
          {profile && (
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                🌾 {profile.crops}
              </span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                📐 {profile.landSize} acres
              </span>
              <span className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium">
                📍 {profile.state}
              </span>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search schemes..."
            className="w-full rounded-xl border border-input bg-card pl-10 pr-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        {/* Recommended Schemes */}
        <h3 className="text-lg font-bold text-foreground mb-4">✅ Recommended Schemes for You</h3>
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
                      {scheme.match}% match
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{scheme.benefit}</p>
                </div>
                <span className="text-muted-foreground text-lg shrink-0">→</span>
              </div>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">No schemes found matching your search.</p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <Link
            to="/documents"
            className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="text-2xl block mb-1">📄</span>
            <span className="text-xs font-semibold text-foreground">Upload Documents</span>
          </Link>
          <Link
            to="/tracking"
            className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md transition-shadow"
          >
            <span className="text-2xl block mb-1">📊</span>
            <span className="text-xs font-semibold text-foreground">Track Applications</span>
          </Link>
        </div>
      </div>

      {/* Voice FAB */}
      <button
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center text-2xl hover:scale-110 transition-transform z-50"
        title="Voice Assistant — Speak to find schemes"
      >
        🎤
      </button>
    </div>
  );
}
