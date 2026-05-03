import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/scope")({
  head: () => ({
    meta: [
      { title: "Problem Scope — AgriTech" },
      { name: "description", content: "Scope, criteria, and constraints of the AgriTech platform." },
    ],
  }),
  component: ScopePage,
});

function ScopePage() {
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title="Problem Scope" subtitle="Building a digital ecosystem for scheme discovery" />

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">🎯 Key Focus Areas</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Maintain dynamic farmer profiles (land, crops, income, location)</li>
            <li>• Provide personalized scheme recommendations</li>
            <li>• Track applications, documents, and approval status</li>
            <li>• Improve recommendation accuracy using data analysis</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">⚙️ System Capabilities</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Multilingual, voice-based conversational interface</li>
            <li>• OCR-based document digitization & validation</li>
            <li>• Offline functionality for rural areas</li>
            <li>• Explainable eligibility insights for transparency</li>
          </ul>
        </div>
      </div>

      <SectionHeading title="Criteria & Constraints" />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground mb-3">✅ Criteria</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Simple, multilingual, user-friendly interface</li>
            <li>• Structured farmer profiles</li>
            <li>• Accurate, personalized recommendations</li>
            <li>• Voice-based conversational interaction</li>
            <li>• End-to-end assistance</li>
            <li>• Explainable AI with clear reasoning</li>
          </ul>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground mb-3">⚠️ Constraints</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Frequent government policy updates</li>
            <li>• Inconsistent or incomplete farmer data</li>
            <li>• Rural connectivity issues</li>
            <li>• Complex government database integration</li>
            <li>• High scalability requirements</li>
            <li>• Need for transparent, unbiased AI</li>
          </ul>
        </div>
        <div className="bg-accent rounded-xl p-6 border border-primary/20">
          <h3 className="font-bold text-accent-foreground mb-3">🛠️ Our Approach</h3>
          <ul className="space-y-2 text-muted-foreground text-sm">
            <li>• Modular system design</li>
            <li>• Regular policy updates</li>
            <li>• Strong data validation</li>
            <li>• Cloud-based scalable infrastructure</li>
            <li>• Secure, ethical data handling</li>
            <li>• Transparent AI decisions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
