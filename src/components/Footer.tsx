import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-gradient-hero py-12 text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-2xl mb-2">🌾</p>
        <h3 className="text-lg font-bold mb-1">{t("footerTitle")}</h3>
        <p className="text-sm opacity-70 mb-4">{t("footerSub")}</p>
        <p className="text-xs opacity-50">{t("footerSmall")}</p>
      </div>
    </footer>
  );
}
