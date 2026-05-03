import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-farm.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img src={heroImage} alt="Indian farmland at golden hour" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-[var(--hero-overlay)]" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-primary-foreground/80 text-sm font-medium tracking-widest uppercase mb-4">KG Reddy College of Engineering & Technology • CSE Dept</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
            AgriTech: AI-Powered Government Scheme Discovery
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Empowering Indian farmers to discover, understand, and enroll in government welfare schemes through AI, multilingual voice support, and personalized recommendations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/problem" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Explore the Problem
            </Link>
            <Link to="/features" className="px-6 py-3 rounded-lg bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 font-semibold backdrop-blur-sm hover:bg-primary-foreground/20 transition-colors">
              View Features
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 bg-gradient-section">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          {[
            { num: "140M+", label: "Farmers in India", icon: "👨‍🌾" },
            { num: "100+", label: "Government Schemes", icon: "📋" },
            { num: "60%", label: "Farmers Unaware of Schemes", icon: "❓" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-2xl p-8 shadow-sm border border-border">
              <span className="text-4xl mb-3 block">{s.icon}</span>
              <p className="text-3xl font-extrabold text-gradient-green">{s.num}</p>
              <p className="text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gradient-green mb-12">What We're Building</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🤖", title: "AI Recommendations", desc: "Personalized scheme matching based on farmer profiles — land, crops, income, location." },
              { icon: "🗣️", title: "Multilingual Voice Support", desc: "Conversational interface in local languages with voice input for low-literacy users." },
              { icon: "📄", title: "Document Verification", desc: "OCR-based document digitization and validation for seamless applications." },
              { icon: "📊", title: "Application Tracking", desc: "End-to-end tracking from discovery to enrollment and approval status." },
              { icon: "💡", title: "Explainable AI", desc: "Clear eligibility reasoning so farmers understand why they qualify or don't." },
              { icon: "📶", title: "Offline Access", desc: "Works in rural areas with limited connectivity, syncing when online." },
            ].map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-shadow">
                <span className="text-3xl mb-4 block">{f.icon}</span>
                <h3 className="text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
