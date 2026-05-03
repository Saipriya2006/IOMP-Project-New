import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/documents")({
  head: () => ({
    meta: [
      { title: "Document Upload — AgriTech" },
      { name: "description", content: "Upload and verify documents for scheme applications." },
    ],
  }),
  component: DocumentsPage,
});

type DocStatus = "pending" | "verifying" | "verified";

const docTypes: { key: string; label: string; emoji: string; status: DocStatus }[] = [
  { key: "aadhaar", label: "Aadhaar Card", emoji: "🪪", status: "pending" },
  { key: "land", label: "Land Documents", emoji: "📜", status: "pending" },
  { key: "income", label: "Income Proof", emoji: "💵", status: "pending" },
  { key: "bank", label: "Bank Passbook", emoji: "🏦", status: "pending" },
];

function DocumentsPage() {
  const [docs, setDocs] = useState(docTypes.map((d) => ({ ...d })));

  const handleUpload = (key: string) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.key === key
          ? { ...d, status: "verifying" as DocStatus }
          : d
      )
    );
    // Simulate OCR verification
    setTimeout(() => {
      setDocs((prev) =>
      prev.map((d) =>
          d.key === key
            ? { ...d, status: "verified" as DocStatus }
            : d
        )
      );
    }, 2000);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-2">📄</span>
          <h1 className="text-2xl font-bold text-gradient-green">Document Upload</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Upload your documents — our OCR system will verify them automatically
          </p>
        </div>

        <div className="space-y-3">
          {docs.map((doc) => (
            <div key={doc.key} className="bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{doc.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold text-foreground text-sm">{doc.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {doc.status === "pending" && "Not uploaded yet"}
                    {doc.status === "verifying" && "🔄 Running OCR verification..."}
                    {doc.status === "verified" && "✅ Verified & digitized"}
                  </p>
                </div>
                {doc.status === "pending" && (
                  <button
                    onClick={() => handleUpload(doc.key)}
                    className="px-3 py-1.5 text-xs rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                  >
                    Upload
                  </button>
                )}
                {doc.status === "verifying" && (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                )}
                {doc.status === "verified" && (
                  <span className="text-primary text-xl">✓</span>
                )}
              </div>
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
