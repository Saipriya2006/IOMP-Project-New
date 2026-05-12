import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/problem")({
  head: () => ({
    meta: [
      { title: "Problem Statement — KisanMitra AI" },
      { name: "description", content: "Understanding the challenges Indian farmers face in accessing government welfare schemes." },
    ],
  }),
  component: ProblemPage,
});

function ProblemPage() {
  const { t } = useI18n();
  return (
    <div className="py-20 px-4 max-w-5xl mx-auto">
      <SectionHeading title={t("problemTitle")} subtitle={t("problemSubtitle")} />

      <div className="bg-card rounded-2xl p-8 border border-border shadow-sm mb-12">
        <p className="text-lg text-foreground leading-relaxed">{t("problemBody")}</p>
      </div>

      <SectionHeading title={t("introTitle")} subtitle={t("introSubtitle")} />

      <div className="space-y-6">
        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">{t("agriTitle")}</h3>
          <p className="text-muted-foreground">{t("agriBody")}</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="font-bold text-foreground text-lg mb-3">{t("resultTitle")}</h3>
          <p className="text-muted-foreground">{t("resultBody")}</p>
        </div>

        <div className="bg-accent rounded-xl p-6 border border-primary/20">
          <h3 className="font-bold text-accent-foreground text-lg mb-3">{t("addressTitle")}</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• {t("addr1")}</li>
            <li>• {t("addr2")}</li>
            <li>• {t("addr3")}</li>
            <li>• {t("addr4")}</li>
            <li>• {t("addr5")}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
