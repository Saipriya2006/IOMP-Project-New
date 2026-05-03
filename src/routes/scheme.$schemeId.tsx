import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/scheme/$schemeId")({
  head: () => ({
    meta: [
      { title: "Scheme Details — AgriTech" },
      { name: "description", content: "View scheme details, eligibility, and apply." },
    ],
  }),
  component: SchemeDetailPage,
});

const schemesData: Record<string, {
  name: string;
  emoji: string;
  benefit: string;
  description: string;
  eligibility: string[];
  documents: string[];
  aiReason: string;
}> = {
  "pm-kisan": {
    name: "PM-KISAN Samman Nidhi",
    emoji: "💰",
    benefit: "₹6,000/year in 3 installments directly to bank account",
    description: "Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all farmer families across the country, payable in three equal installments of ₹2,000.",
    eligibility: [
      "Must be a land-holding farmer family",
      "Land should be used for agricultural purposes",
      "Family income should be below specified threshold",
      "Must have valid Aadhaar card",
      "Must have bank account linked to Aadhaar",
    ],
    documents: ["Aadhaar Card", "Land Ownership Documents", "Bank Passbook", "State Domicile Certificate"],
    aiReason: "Based on your profile: You own 2.5 acres of agricultural land in Telangana, grow Rice & Cotton, and your income is below ₹1,00,000/year. You meet ALL eligibility criteria for PM-KISAN.",
  },
  "pmfby": {
    name: "PM Fasal Bima Yojana",
    emoji: "🛡️",
    benefit: "Crop insurance at 2% premium for Kharif, 1.5% for Rabi crops",
    description: "Provides comprehensive crop insurance coverage to farmers against crop loss or damage arising out of unforeseen events like natural calamities, pests, and diseases.",
    eligibility: [
      "All farmers including sharecroppers and tenant farmers",
      "Crops should be notified by the government",
      "Must enroll before the cut-off date for each season",
    ],
    documents: ["Aadhaar Card", "Land Records / Lease Agreement", "Bank Account Details", "Sowing Certificate"],
    aiReason: "You grow Rice and Cotton — both are notified crops under PMFBY. As a small farmer in Telangana, you qualify for subsidized premium rates.",
  },
  "kcc": {
    name: "Kisan Credit Card",
    emoji: "💳",
    benefit: "Short-term credit at 4% interest (with subvention) up to ₹3 Lakhs",
    description: "Kisan Credit Card scheme provides affordable credit to farmers for their agricultural needs, including purchase of inputs, post-harvest expenses, and maintenance of farm assets.",
    eligibility: [
      "All farmers — individual or joint borrowers who are owner cultivators",
      "Tenant farmers, oral lessees, and sharecroppers",
      "Self-Help Groups or Joint Liability Groups of farmers",
    ],
    documents: ["Aadhaar Card", "Land Documents", "Passport Size Photos", "Application Form from Bank"],
    aiReason: "As a small farmer with 2.5 acres of cultivable land, you are eligible for KCC with a credit limit based on your land holding and crop pattern.",
  },
  "soil-health": {
    name: "Soil Health Card Scheme",
    emoji: "🧪",
    benefit: "Free soil testing with nutrient-specific fertilizer recommendations",
    description: "Government issues Soil Health Cards every 2 years with crop-wise recommendations on nutrients and fertilizers required for your specific soil type.",
    eligibility: [
      "All farmers across India",
      "No income or land size restrictions",
    ],
    documents: ["Aadhaar Card", "Land Details"],
    aiReason: "All farmers are eligible regardless of land size. Since you grow Rice and Cotton, soil health data can significantly improve your yield and reduce fertilizer costs.",
  },
  "mksp": {
    name: "Mahila Kisan Sashaktikaran Pariyojana",
    emoji: "👩‍🌾",
    benefit: "Training, resources, and capacity building for women in agriculture",
    description: "A sub-component of DAY-NRLM aimed at empowering women in agriculture by providing them with sustainable agricultural practices and better access to resources.",
    eligibility: [
      "Women farmers or women-headed farming households",
      "Members of Self-Help Groups under NRLM",
      "Priority to small and marginal women farmers",
    ],
    documents: ["Aadhaar Card", "SHG Membership Proof", "Land Documents (if applicable)"],
    aiReason: "This scheme is available for women farmers in rural areas. If any woman in your family is involved in farming, she may be eligible for training and resource support.",
  },
};

function SchemeDetailPage() {
  const { schemeId } = Route.useParams();
  const scheme = schemesData[schemeId];

  if (!scheme) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <div className="text-center">
          <span className="text-5xl block mb-4">❓</span>
          <h2 className="text-xl font-bold text-foreground mb-2">Scheme Not Found</h2>
          <Link to="/dashboard" className="text-primary font-semibold hover:underline">← Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-sm text-primary font-semibold hover:underline mb-4 inline-block">
          ← Back to Dashboard
        </Link>

        {/* Header */}
        <div className="bg-card rounded-2xl border border-border p-6 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-4xl">{scheme.emoji}</span>
            <h1 className="text-xl font-bold text-foreground">{scheme.name}</h1>
          </div>
          <p className="text-muted-foreground text-sm mb-4">{scheme.description}</p>
          <div className="bg-primary/5 rounded-lg px-4 py-3 border border-primary/20">
            <p className="text-sm font-bold text-primary">💰 Benefits</p>
            <p className="text-sm text-foreground mt-1">{scheme.benefit}</p>
          </div>
        </div>

        {/* AI Explanation */}
        <div className="bg-card rounded-2xl border-2 border-primary/30 p-5 mb-4">
          <p className="text-sm font-bold text-primary mb-2">🤖 AI Eligibility Analysis</p>
          <p className="text-sm text-foreground leading-relaxed">{scheme.aiReason}</p>
        </div>

        {/* Eligibility */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-4">
          <h3 className="font-bold text-foreground mb-3">✅ Eligibility Criteria</h3>
          <ul className="space-y-2">
            {scheme.eligibility.map((e, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                <span className="text-primary mt-0.5">✔</span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Documents */}
        <div className="bg-card rounded-2xl border border-border p-5 mb-6">
          <h3 className="font-bold text-foreground mb-3">📄 Required Documents</h3>
          <ul className="space-y-2">
            {scheme.documents.map((d, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                <span className="text-muted-foreground">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Apply Button */}
        <Link
          to="/documents"
          className="block w-full text-center py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity"
        >
          📝 Apply Now — Upload Documents
        </Link>
      </div>
    </div>
  );
}
