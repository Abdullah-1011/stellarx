import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  Megaphone,
  Globe,
  Share2,
  Printer,
  Play,
  Film,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const servicesData = [
  {
    key: "marketing",
    icon: Megaphone,
    href: "/services/marketing",
    items: ["SEO", "Google Ads", "Social Media Marketing", "Email Marketing"],
  },
  {
    key: "web",
    icon: Globe,
    href: "/services/web-development",
    items: ["WordPress", "E-commerce", "Web Apps", "Landing Pages"],
  },
  {
    key: "social",
    icon: Share2,
    href: "/services/social-media",
    items: ["Instagram", "Facebook", "LinkedIn", "TikTok"],
  },
  {
    key: "print",
    icon: Printer,
    href: "/services/print-design",
    items: ["Brochures", "Business Cards", "Billboards", "Packaging"],
  },
  {
    key: "motion",
    icon: Play,
    href: "/services/motion-graphics",
    items: ["Explainer Videos", "Logo Animations", "2D Animation", "Typography"],
  },
  {
    key: "video",
    icon: Film,
    href: "/services/video-editing",
    items: ["Commercials", "Event Videos", "Social Clips", "Color Grading"],
  },
];

export default function ServicesPage() {
  const t = useTranslations("services");

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold">{t("title")}</h1>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map(({ key, icon: Icon, href, items }) => (
            <div
              key={key}
              className="group p-6 rounded-xl border border-gray-800 bg-stellar-dark-2 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-white mb-3">
                {t(key)}
              </h2>
              <ul className="space-y-2 mb-6">
                {items.map((item) => (
                  <li key={item} className="text-sm text-gray-400 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-purple-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={href}
                className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors"
              >
                <span>Learn More</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
