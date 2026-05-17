import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — AgriTech" },
      { name: "description", content: "Meet the team behind the AgriTech platform." },
    ],
  }),
  component: TeamPage,
});

const members = [
  { name: "K. Balu Yadav", roll: "22QM1A0580", role: "Team Member" },
  { name: "M. Sai Priya", roll: "23QM1A0595", role: "Team Member" },
  { name: "P. Koushik Reddy", roll: "23QM1A05D1", role: "Team Member" },
];

function TeamPage() {
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title="Our Team" subtitle="Industry Oriented Mini Project — Review 1" />

      {/* Guide */}
      <div className="bg-gradient-hero rounded-2xl p-8 text-center mb-12">
        <p className="text-primary-foreground/70 text-sm uppercase tracking-wider mb-1">Internal Guide</p>
        <h3 className="text-2xl font-bold text-primary-foreground">Dr. B. Hari Krishna</h3>
        <p className="text-primary-foreground/70">Professor — CSE Dept</p>
        <p className="text-primary-foreground/50 text-sm mt-1">KG Reddy College of Engineering & Technology (Autonomous)</p>
      </div>

      {/* Members */}
      <div className="grid sm:grid-cols-3 gap-6">
        {members.map((m) => (
          <div key={m.roll} className="bg-card rounded-xl p-6 border border-border text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👤</span>
            </div>
            <h3 className="font-bold text-foreground">{m.name}</h3>
            <p className="text-sm text-primary font-medium">{m.role}</p>
            <p className="text-xs text-muted-foreground mt-1">{m.roll}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
