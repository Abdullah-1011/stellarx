import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Target, Eye } from "lucide-react";

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold">{t("title")}</h1>
          <p className="mt-2 text-purple-400">{t("subtitle")}</p>
        </div>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          <p className="text-lg">{t("paragraph1")}</p>
          <p className="text-lg">{t("paragraph2")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <div className="p-8 rounded-xl border border-gray-800 bg-stellar-dark-2">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {t("mission")}
            </h3>
            <p className="text-gray-400">{t("missionText")}</p>
          </div>

          <div className="p-8 rounded-xl border border-gray-800 bg-stellar-dark-2">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {t("vision")}
            </h3>
            <p className="text-gray-400">{t("visionText")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
