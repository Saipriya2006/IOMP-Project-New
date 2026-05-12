import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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

type DocStatus = "pending" | "verifying" | "verified";
type Doc = { key: string; labelKey: TKey; emoji: string; status: DocStatus };

const initialDocs: Doc[] = [
  { key: "aadhaar", labelKey: "aadhaarDoc", emoji: "🪪", status: "pending" },
  { key: "land", labelKey: "landDoc", emoji: "📜", status: "pending" },
  { key: "income", labelKey: "incomeDoc", emoji: "💵", status: "pending" },
  { key: "bank", labelKey: "bankDoc", emoji: "🏦", status: "pending" },
];

function DocumentsPage() {
  const { t } = useI18n();
  const [docs, setDocs] = useState<Doc[]>(initialDocs);

  const handleClick = (key: string) => {
    setDocs((prev) => prev.map((d) => d.key === key
      ? { ...d, status: d.status === "verified" ? "pending" : "verifying" }
      : d));
    setTimeout(() => {
      setDocs((prev) => prev.map((d) => d.key === key && d.status === "verifying"
        ? { ...d, status: "verified" }
        : d));
    }, 900);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">📄</span>
          <h1 className="text-2xl font-bold text-gradient-green">{t("uploadDocs")}</h1>
          <p className="text-muted-foreground text-sm mt-1">{t("uploadHint")}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {docs.map((doc) => (
            <button
              type="button"
              key={doc.key}
              onClick={() => handleClick(doc.key)}
              className={`bg-card rounded-xl border-2 p-5 text-center transition-all cursor-pointer ${
                doc.status === "verified"
                  ? "border-primary bg-primary/5"
                  : "border-dashed border-border hover:border-primary/50"
              }`}
            >
              <span className="text-3xl block mb-2">{doc.emoji}</span>
              <p className="font-semibold text-foreground text-sm mb-2">{t(doc.labelKey)}</p>
              {doc.status === "pending" && (
                <div className="mx-auto w-7 h-7 rounded-full border-2 border-border flex items-center justify-center text-muted-foreground text-xs">
                  ○
                </div>
              )}
              {doc.status === "verifying" && (
                <div className="mx-auto w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              )}
              {doc.status === "verified" && (
                <div className="mx-auto w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  ✓
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="bg-muted/50 rounded-xl p-4 mt-6 border border-border">
          <p className="text-xs text-muted-foreground"><strong>🔒</strong> {t("secureNote")}</p>
        </div>
      </div>
    </div>
  );
}
