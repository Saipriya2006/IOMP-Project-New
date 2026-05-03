import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/problem")({
  head: () => ({
    meta: [
      { title: "Problem Statement — AgriTech" },
      { name: "description", content: "Understanding the challenges Indian farmers face in accessing government welfare schemes." },
    ],
  }),
  component: ProblemPage,
});

function ProblemPage() {
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title="Problem Statement" subtitle="Why this platform is needed" />

      <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-12">
        <p className="text-lg text-foreground leading-relaxed">
          The AI-Powered Government Scheme Discovery Platform is designed to help farmers easily find and access relevant government schemes. By analyzing user details such as land, crops, income, and location, the system recommends suitable schemes, explains eligibility, and guides users through the application process using a multilingual conversational interface with voice support. It also enables document verification and application tracking to improve awareness, accessibility, and successful enrollment in welfare programs.
        </p>
      </div>

      <SectionHeading title="Introduction" subtitle="Agriculture & the need for digital intervention" />

      <div className="space-y-6">
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">🌾 Agriculture in India</h3>
          <p className="text-muted-foreground">Agriculture is the backbone of India's economy, supporting millions of farmers. Despite numerous government welfare schemes, many farmers struggle with lack of awareness, complex eligibility & documentation, language and literacy barriers, and non-personalized, difficult government portals.</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">⚠️ The Result</h3>
          <p className="text-muted-foreground">This leads to low adoption of schemes and dependence on intermediaries, preventing farmers from receiving the benefits they deserve.</p>
        </div>

        <div className="bg-accent rounded-xl p-6 border border-primary/20">
          <h3 className="font-bold text-accent-foreground text-lg mb-3">✅ Our Solution Addresses This By</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Using AI to analyze farmer profiles</li>
            <li>• Recommending personalized eligible schemes</li>
            <li>• Providing multilingual voice-based assistance</li>
            <li>• Offering explainable eligibility insights</li>
            <li>• Supporting offline access & document verification</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
