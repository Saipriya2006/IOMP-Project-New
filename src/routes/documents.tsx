import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type ChangeEvent } from "react";
import { useI18n, type TKey } from "@/lib/i18n";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Document Upload — KisanMitra AI" },
      { name: "description", content: "Upload and verify documents for scheme applications with OCR." },
    ],
  }),
  component: DocumentsPage,
});

type DocStatus = "pending" | "uploading" | "verifying" | "verified";
type Doc = { key: string; labelKey: TKey; emoji: string; status: DocStatus; fileName?: string; progress: number };

const initialDocs: Doc[] = [
  { key: "aadhaar", labelKey: "aadhaarDoc", emoji: "🪪", status: "pending", progress: 0 },
  { key: "land", labelKey: "landDoc", emoji: "📜", status: "pending", progress: 0 },
  { key: "income", labelKey: "incomeDoc", emoji: "💵", status: "pending", progress: 0 },
  { key: "bank", labelKey: "bankDoc", emoji: "🏦", status: "pending", progress: 0 },
];

type ExtraDoc = { id: string; name: string; status: DocStatus; fileName?: string; progress: number };

function DocumentsPage() {
  const { t } = useI18n();
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [extras, setExtras] = useState<ExtraDoc[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  const simulateUpload = (
    fileName: string,
    setStatus: (s: DocStatus, p: number, name?: string) => void
  ) => {
    setStatus("uploading", 0, fileName);
    let p = 0;
    const iv = setInterval(() => {
      p += 20;
      if (p >= 100) {
        clearInterval(iv);
        setStatus("verifying", 100, fileName);
        setTimeout(() => setStatus("verified", 100, fileName), 800);
      } else {
        setStatus("uploading", p, fileName);
      }
    }, 200);
  };

  const handleDocFile = (key: string) => (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    simulateUpload(f.name, (status, progress, fileName) =>
      setDocs((prev) => prev.map((d) => d.key === key ? { ...d, status, progress, fileName } : d))
    );
  };

  const handleExtraFile = (id: string) => (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (!f) return;
    simulateUpload(f.name, (status, progress, fileName) =>
      setExtras((prev) => prev.map((d) => d.id === id ? { ...d, status, progress, fileName } : d))
    );
  };

  const addExtra = () => {
    setExtras((p) => [...p, { id: `extra-${Date.now()}`, name: "", status: "pending", progress: 0 }]);
  };
  const removeExtra = (id: string) => setExtras((p) => p.filter((e) => e.id !== id));
  const setExtraName = (id: string, name: string) => setExtras((p) => p.map((e) => e.id === id ? { ...e, name } : e));

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const sendFeedback = () => {
    if (!feedback.trim()) return;
    setFeedbackSent(true);
    setFeedback("");
    setTimeout(() => setFeedbackSent(false), 4000);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">📄</span>
          <h1 className="text-2xl font-bold text-gradient-green">{t("uploadDocs")}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t("uploadHint")}</p>
        </div>

        {submitted && (
          <div className="mb-4 bg-primary/10 border border-primary/30 text-primary rounded-xl px-4 py-3 text-sm font-semibold text-center">
            ✅ {t("appSubmitted")}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          {docs.map((doc) => (
            <DocCard
              key={doc.key}
              emoji={doc.emoji}
              title={t(doc.labelKey)}
              status={doc.status}
              progress={doc.progress}
              fileName={doc.fileName}
              onChange={handleDocFile(doc.key)}
              t={t}
            />
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {extras.map((ex) => (
            <div key={ex.id} className="bg-card rounded-xl border-2 border-dashed border-border p-4">
              <div className="flex gap-2 mb-3">
                <input
                  value={ex.name}
                  onChange={(e) => setExtraName(ex.id, e.target.value)}
                  placeholder={t("docNamePh")}
                  className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button
                  type="button"
                  onClick={() => removeExtra(ex.id)}
                  className="px-3 py-2 rounded-lg bg-destructive/10 text-destructive text-xs font-semibold hover:bg-destructive/20"
                >
                  ✕ {t("remove")}
                </button>
              </div>
              <DocCard
                emoji="📎"
                title={ex.name || t("docNamePh")}
                status={ex.status}
                progress={ex.progress}
                fileName={ex.fileName}
                onChange={handleExtraFile(ex.id)}
                t={t}
                compact
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addExtra}
            className="w-full py-3 rounded-xl border-2 border-dashed border-primary/40 text-primary font-semibold text-sm hover:bg-primary/5 transition-colors"
          >
            {t("addDocument")}
          </button>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full mt-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow hover:opacity-90 transition-opacity"
        >
          📤 {t("submitApplication")}
        </button>

        <div className="bg-muted/50 rounded-xl p-4 mt-6 border border-border">
          <p className="text-xs text-muted-foreground"><strong>🔒</strong> {t("secureNote")}</p>
        </div>

        {/* Feedback section */}
        <div className="mt-8 bg-card rounded-2xl border border-border p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">💬</span>
            <h3 className="font-bold text-foreground">{t("feedbackTitle")}</h3>
          </div>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder={t("feedbackPh")}
            rows={4}
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
          />
          <button
            type="button"
            onClick={sendFeedback}
            className="mt-3 w-full sm:w-auto px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            ✉️ {t("submitFeedback")}
          </button>
          {feedbackSent && (
            <p className="mt-3 text-sm text-primary font-semibold">✅ {t("feedbackThanks")}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function DocCard({
  emoji, title, status, progress, fileName, onChange, t, compact,
}: {
  emoji: string; title: string; status: DocStatus; progress: number; fileName?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void; t: (k: TKey) => string; compact?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div
      className={`bg-card rounded-xl border-2 p-5 text-center transition-all ${
        status === "verified" ? "border-primary bg-primary/5" : "border-dashed border-border"
      } ${compact ? "p-3" : ""}`}
    >
      <span className="text-3xl block mb-2">{emoji}</span>
      <p className="font-semibold text-foreground text-sm mb-2 truncate">{title}</p>

      {status === "pending" && (
        <>
          <input ref={ref} type="file" className="hidden" onChange={onChange} accept="image/*,.pdf" />
          <button
            type="button"
            onClick={() => ref.current?.click()}
            className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary/20"
          >
            📤 {t("uploadFile")}
          </button>
        </>
      )}

      {status === "uploading" && (
        <div className="mt-2">
          <div className="h-1.5 bg-muted rounded-full overflow-hidden mb-1">
            <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[11px] text-muted-foreground">{t("uploading")} {progress}%</p>
        </div>
      )}

      {status === "verifying" && (
        <div className="mt-2 flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-[11px] text-muted-foreground">{t("verifying")}</p>
        </div>
      )}

      {status === "verified" && (
        <div className="mt-1">
          <div className="mx-auto w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-1">✓</div>
          <p className="text-[11px] text-primary font-semibold">{t("uploaded")}</p>
          {fileName && <p className="text-[10px] text-muted-foreground truncate mt-0.5">{fileName}</p>}
        </div>
      )}
    </div>
  );
}
