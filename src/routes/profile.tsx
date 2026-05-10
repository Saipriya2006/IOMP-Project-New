import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Farmer Profile Setup — AgriTech" },
      { name: "description", content: "Set up your farmer profile for personalized scheme recommendations." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const [form, setForm] = useState({
    name: "",
    village: "",
    district: "",
    state: "",
    landSize: "",
    landType: "irrigated",
    crops: "",
    income: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const filledCount = Object.values(form).filter((v) => v && v.toString().trim().length > 0).length;
  const totalFields = Object.keys(form).length;
  const progress = Math.round((filledCount / totalFields) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("farmerProfile", JSON.stringify(form));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4">
        <div className="bg-card rounded-2xl border border-border p-8 max-w-md w-full text-center">
          <span className="text-5xl block mb-4">✅</span>
          <h2 className="text-2xl font-bold text-foreground mb-2">Profile Saved!</h2>
          <p className="text-muted-foreground mb-6">
            Your profile has been saved. AI will now recommend schemes tailored to you.
          </p>
          <Link
            to="/dashboard"
            className="inline-block px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity"
          >
            Go to Dashboard →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">👨‍🌾</span>
          <h1 className="text-2xl font-bold text-gradient-green">Farmer Profile Setup</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Fill your details so AI can recommend the best schemes for you
          </p>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Profile completion</span>
            <span className="font-bold text-primary">{progress}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">Full Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Village *</label>
              <input
                name="village"
                value={form.village}
                onChange={handleChange}
                required
                placeholder="Village name"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">District *</label>
              <input
                name="district"
                value={form.district}
                onChange={handleChange}
                required
                placeholder="District"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">State *</label>
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Select State</option>
              <option value="Telangana">Telangana</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              <option value="Madhya Pradesh">Madhya Pradesh</option>
              <option value="Rajasthan">Rajasthan</option>
              <option value="Punjab">Punjab</option>
              <option value="Bihar">Bihar</option>
            </select>
          </div>

          {/* Land */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Land Size (acres) *</label>
              <input
                name="landSize"
                type="number"
                value={form.landSize}
                onChange={handleChange}
                required
                placeholder="e.g. 2.5"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">Land Type</label>
              <select
                name="landType"
                value={form.landType}
                onChange={handleChange}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="irrigated">Irrigated</option>
                <option value="rainfed">Rain-fed</option>
                <option value="dryland">Dryland</option>
              </select>
            </div>
          </div>

          {/* Crops */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">Crops Grown *</label>
            <input
              name="crops"
              value={form.crops}
              onChange={handleChange}
              required
              placeholder="e.g. Rice, Cotton, Maize"
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          {/* Income */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">Annual Income Range *</label>
            <select
              name="income"
              value={form.income}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="">Select range</option>
              <option value="below-1L">Below ₹1,00,000</option>
              <option value="1L-3L">₹1,00,000 – ₹3,00,000</option>
              <option value="3L-5L">₹3,00,000 – ₹5,00,000</option>
              <option value="above-5L">Above ₹5,00,000</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity mt-2"
          >
            💾 Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
