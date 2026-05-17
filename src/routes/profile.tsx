import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { MicInput } from "@/components/MicInput";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Farmer Profile Setup — KisanMitra AI" },
      { name: "description", content: "Set up your farmer profile for personalized scheme recommendations." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", village: "", district: "", state: "",
    landSize: "", landType: "irrigated", crops: "", income: "",
    farmerCategory: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill if profile already exists (edit mode)
  useEffect(() => {
    const stored = localStorage.getItem("farmerProfile");
    if (stored) {
      try { setForm((p) => ({ ...p, ...JSON.parse(stored) })); } catch {}
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const setField = (name: string, value: string) => {
    setForm((p) => ({ ...p, [name]: value }));
  };

  const filledCount = Object.values(form).filter((v) => v && v.toString().trim().length > 0).length;
  const progress = Math.round((filledCount / Object.keys(form).length) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("farmerProfile", JSON.stringify(form));
    localStorage.setItem("farmerProfileUpdatedAt", Date.now().toString());
    setSubmitted(true);
    // Auto-navigate to dashboard so fresh recommendations show
    setTimeout(() => navigate({ to: "/dashboard" }), 1400);
  };

  if (submitted) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4">
        <div className="bg-card rounded-2xl border border-border p-8 max-w-md w-full text-center">
          <span className="text-5xl block mb-4">✅</span>
          <h2 className="text-2xl font-bold text-foreground mb-2">{t("profileSaved")}</h2>
          <p className="text-muted-foreground mb-4">{t("profileSavedDesc")}</p>
          <div className="flex items-center justify-center gap-2 text-sm text-primary font-semibold">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span>{t("redirectingToDash")}</span>
          </div>
        </div>
      </div>
    );
  }

  const inputCls = "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">👨‍🌾</span>
          <h1 className="text-2xl font-bold text-gradient-green">{t("farmerProfile")}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t("profileSubtitle")}</p>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>{t("progress")}</span>
            <span className="font-bold text-primary">{progress}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{t("fullName")} *</label>
            <div className="flex gap-2">
              <input name="name" value={form.name} onChange={handleChange} required placeholder={t("enterName")} className={inputCls} />
              <MicInput onResult={(v) => setField("name", v)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">{t("village")} *</label>
              <div className="flex gap-2">
                <input name="village" value={form.village} onChange={handleChange} required placeholder={t("villagePh")} className={inputCls} />
                <MicInput onResult={(v) => setField("village", v)} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">{t("district")} *</label>
              <div className="flex gap-2">
                <input name="district" value={form.district} onChange={handleChange} required placeholder={t("districtPh")} className={inputCls} />
                <MicInput onResult={(v) => setField("district", v)} />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{t("state")} *</label>
            <select name="state" value={form.state} onChange={handleChange} required className={inputCls}>
              <option value="">{t("selectState")}</option>
              {["Telangana","Andhra Pradesh","Karnataka","Maharashtra","Tamil Nadu","Uttar Pradesh","Madhya Pradesh","Rajasthan","Punjab","Bihar"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">{t("landSize")} *</label>
              <input name="landSize" type="number" value={form.landSize} onChange={handleChange} required placeholder={t("landSizePh")} className={inputCls} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1">{t("landType")}</label>
              <select name="landType" value={form.landType} onChange={handleChange} className={inputCls}>
                <option value="irrigated">{t("irrigated")}</option>
                <option value="rainfed">{t("rainfed")}</option>
                <option value="dryland">{t("dryland")}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{t("crops")} *</label>
            <div className="flex gap-2">
              <input name="crops" value={form.crops} onChange={handleChange} required placeholder={t("cropsPh")} className={inputCls} />
              <MicInput onResult={(v) => setField("crops", v)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{t("income")} *</label>
            <select name="income" value={form.income} onChange={handleChange} required className={inputCls}>
              <option value="">{t("selectRange")}</option>
              <option value="below-1L">Below ₹1,00,000</option>
              <option value="1L-3L">₹1,00,000 – ₹3,00,000</option>
              <option value="3L-5L">₹3,00,000 – ₹5,00,000</option>
              <option value="above-5L">Above ₹5,00,000</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-1">{t("farmerCategory")} *</label>
            <select name="farmerCategory" value={form.farmerCategory} onChange={handleChange} required className={inputCls}>
              <option value="">{t("selectCategory")}</option>
              <option value="marginal">{t("catMarginal")}</option>
              <option value="small">{t("catSmall")}</option>
              <option value="medium">{t("catMedium")}</option>
              <option value="large">{t("catLarge")}</option>
            </select>
          </div>

          <button type="submit" className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity mt-2">
            💾 {t("saveProfile")}
          </button>
        </form>
      </div>
    </div>
  );
}
