import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/users")({
  head: () => ({
    meta: [
      { title: "End Users — AgriTech" },
      { name: "description", content: "Who the AgriTech platform serves — farmers, officials, and policymakers." },
    ],
  }),
  component: UsersPage,
});

const userGroups = [
  {
    icon: "👨‍🌾",
    title: "Primary — Farmers & Rural Citizens",
    color: "bg-primary/10 border-primary/20",
    points: [
      "Discover personalized government schemes",
      "Understand eligibility in simple language",
      "Reduces dependency on intermediaries",
      "Improves awareness of available benefits",
    ],
  },
  {
    icon: "🏛️",
    title: "Secondary — Government Officials",
    color: "bg-earth/10 border-earth/20",
    points: [
      "Monitor scheme adoption & trends",
      "Verify applications efficiently",
      "Track processing timelines",
      "Plan targeted outreach campaigns",
    ],
  },
  {
    icon: "📊",
    title: "Institutional — Policymakers",
    color: "bg-gold/10 border-gold/20",
    points: [
      "Analyze scheme effectiveness",
      "Assess policy impact across regions",
      "Optimize resource allocation",
      "Integrate with rural development programs",
    ],
  },
];

function UsersPage() {
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title="Client & End Users" subtitle="A collaborative ecosystem connecting farmers and government" />

      <div className="grid md:grid-cols-3 gap-6">
        {userGroups.map((g) => (
          <div key={g.title} className={`rounded-2xl p-6 border ${g.color}`}>
            <span className="text-4xl mb-4 block">{g.icon}</span>
            <h3 className="font-bold text-foreground text-lg mb-4">{g.title}</h3>
            <ul className="space-y-3">
              {g.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-primary mt-0.5">•</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
