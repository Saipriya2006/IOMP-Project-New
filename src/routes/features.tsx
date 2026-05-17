import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features & Gap Analysis — AgriTech" },
      { name: "description", content: "How AgriTech improves upon existing government scheme portals." },
    ],
  }),
  component: FeaturesPage,
});

const gaps = [
  { existing: "Static Information", ours: "Personalized Recommendations", desc: "Tailored scheme suggestions based on farmer profile." },
  { existing: "Manual Eligibility Check", ours: "Automated Eligibility Engine", desc: "System automatically checks and explains eligibility." },
  { existing: "Limited Language Support", ours: "Multilingual Voice Assistance", desc: "Voice-based interaction in local languages." },
  { existing: "Separate Portals", ours: "Unified End-to-End System", desc: "Discovery, application, documents, and tracking in one place." },
  { existing: "No Explainability", ours: "Transparent AI Decisions", desc: "Clear reasons why farmers qualify or don't." },
  { existing: "Online-Only Access", ours: "Offline Capability", desc: "Works without internet, syncs when connected." },
  { existing: "Limited Analytics", ours: "Data-Driven Governance", desc: "Adoption and performance analytics for policymakers." },
];

function FeaturesPage() {
  return (
    <div className="py-20 px-4 max-w-6xl mx-auto">
      <SectionHeading title="Gap Analysis" subtitle="How we improve upon existing systems" />

      <div className="space-y-4">
        {gaps.map((g) => (
          <div key={g.existing} className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-[1fr,auto,1fr] items-center">
              <div className="p-5">
                <span className="text-xs font-medium uppercase tracking-wider text-destructive/70">Existing</span>
                <p className="font-semibold text-foreground mt-1">{g.existing}</p>
              </div>
              <div className="hidden md:flex items-center justify-center px-4">
                <span className="text-2xl text-primary">→</span>
              </div>
              <div className="p-5 bg-accent/50">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">Our Solution</span>
                <p className="font-semibold text-foreground mt-1">{g.ours}</p>
                <p className="text-sm text-muted-foreground mt-1">{g.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
