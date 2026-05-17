import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Literature Survey — AgriTech" },
      { name: "description", content: "Research background and insights behind the AgriTech platform." },
    ],
  }),
  component: ResearchPage,
});

function ResearchPage() {
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title="Literature Survey" subtitle="Existing systems, research insights, and our proposed contribution" />

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">📚 Existing Systems</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Current portals provide static scheme information</li>
            <li>• Farmers must manually search and interpret eligibility</li>
            <li>• Limited support for multilingual or voice-based users</li>
            <li>• Minimal document verification & tracking integration</li>
            <li>• Limited analytics for monitoring adoption</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">🔬 Research Insights</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• AI recommendation engines improve beneficiary matching</li>
            <li>• NLP & conversational AI simplify user interaction</li>
            <li>• Explainable AI increases trust and transparency</li>
            <li>• Offline-capable systems are essential for rural areas</li>
          </ul>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-destructive/5 rounded-xl p-6 border border-destructive/10">
          <h3 className="font-bold text-foreground text-lg mb-3">🔍 Research Gap</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• No unified, personalized, AI-driven platform exists</li>
            <li>• Absence of proactive assistance from discovery to tracking</li>
          </ul>
        </div>
        <div className="bg-accent rounded-xl p-6 border border-primary/20">
          <h3 className="font-bold text-accent-foreground text-lg mb-3">🚀 Our Contribution</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Personalized scheme recommendations</li>
            <li>• Multilingual conversational interface</li>
            <li>• Explainable eligibility reasoning</li>
            <li>• Document verification & workflow tracking</li>
            <li>• Scalable, offline-capable digital ecosystem</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
