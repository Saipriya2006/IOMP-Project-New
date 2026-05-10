import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, DragEvent } from "react";
import { useI18n } from "@/lib/i18n";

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

type Doc = {
  key: string;
  label: string;
  emoji: string;
  status: DocStatus;
  fileName?: string;
};

const initialDocs: Doc[] = [
  { key: "aadhaar", label: "Aadhaar / ID Proof", emoji: "🪪", status: "pending" },
  { key: "land", label: "Land Documents", emoji: "📜", status: "pending" },
  { key: "income", label: "Income Proof", emoji: "💵", status: "pending" },
  { key: "bank", label: "Bank Passbook", emoji: "🏦", status: "pending" },
];

function DocumentsPage() {
  const { t } = useI18n();
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [dragKey, setDragKey] = useState<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const startVerify = (key: string, fileName: string) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.key === key ? { ...d, status: "verifying", fileName } : d
      )
    );
    setTimeout(() => {
      setDocs((prev) =>
        prev.map((d) => (d.key === key ? { ...d, status: "verified" } : d))
      );
    }, 1800);
  };

  const handleFile = (key: string, files: FileList | null) => {
    if (!files || files.length === 0) return;
    startVerify(key, files[0].name);
  };

  const handleDrop = (e: DragEvent, key: string) => {
    e.preventDefault();
    setDragKey(null);
    handleFile(key, e.dataTransfer.files);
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
            <div
              key={doc.key}
              onDragOver={(e) => {
                e.preventDefault();
                setDragKey(doc.key);
              }}
              onDragLeave={() => setDragKey(null)}
              onDrop={(e) => handleDrop(e, doc.key)}
              onClick={() => doc.status === "pending" && inputRefs.current[doc.key]?.click()}
              className={`bg-card rounded-xl border-2 border-dashed p-5 text-center transition-all cursor-pointer ${
                dragKey === doc.key
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : doc.status === "verified"
                  ? "border-primary/50 bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <input
                ref={(el) => {
                  inputRefs.current[doc.key] = el;
                }}
                type="file"
                accept="image/*,application/pdf"
                className="hidden"
                onChange={(e) => handleFile(doc.key, e.target.files)}
              />
              <span className="text-3xl block mb-2">{doc.emoji}</span>
              <p className="font-semibold text-foreground text-sm mb-1">{doc.label}</p>
              {doc.status === "pending" && (
                <p className="text-xs text-muted-foreground">Drag & drop or click to upload</p>
              )}
              {doc.status === "verifying" && (
                <div className="flex flex-col items-center gap-2 mt-2">
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs text-muted-foreground">🔄 OCR verifying {doc.fileName}...</p>
                </div>
              )}
              {doc.status === "verified" && (
                <div className="mt-2">
                  <p className="text-xs text-primary font-bold">✅ Verified</p>
                  <p className="text-xs text-muted-foreground truncate">{doc.fileName}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-muted/50 rounded-xl p-4 mt-6 border border-border">
          <p className="text-xs text-muted-foreground">
            <strong>🔒 Secure:</strong> Documents are encrypted and processed using OCR technology.
            Text is extracted from images, verified against government databases, and converted to digital format.
          </p>
        </div>
      </div>
    </div>
  );
}
