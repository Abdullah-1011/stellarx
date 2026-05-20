"use client";

import { notFound, useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  Megaphone,
  Globe,
  Share2,
  Printer,
  Play,
  Film,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import Button from "@/components/ui/Button";

const serviceSlugs = [
  "marketing",
  "web-development",
  "social-media",
  "print-design",
  "motion-graphics",
  "video-editing",
] as const;

const serviceKeys: Record<string, string> = {
  marketing: "marketing",
  "web-development": "web",
  "social-media": "social",
  "print-design": "print",
  "motion-graphics": "motion",
  "video-editing": "video",
};

const icons: Record<string, typeof Megaphone> = {
  marketing: Megaphone,
  "web-development": Globe,
  "social-media": Share2,
  "print-design": Printer,
  "motion-graphics": Play,
  "video-editing": Film,
};

export default function ServiceDetailPage() {
  const { slug, lang } = useParams<{ slug: string; lang: string }>();
  const t = useTranslations("services");
  const d = useTranslations("service_detail");

  if (!serviceSlugs.includes(slug as typeof serviceSlugs[number])) {
    notFound();
  }

  const key = serviceKeys[slug];
  const Icon = icons[slug];
  const items =
    slug === "marketing"
      ? ["SEO", "Google Ads", "Social Media Marketing", "Email Marketing"]
      : slug === "web-development"
      ? ["WordPress", "E-commerce", "Web Apps", "Landing Pages"]
      : slug === "social-media"
      ? ["Instagram", "Facebook", "LinkedIn", "TikTok"]
      : slug === "print-design"
      ? ["Brochures", "Business Cards", "Billboards", "Packaging"]
      : slug === "motion-graphics"
      ? ["Explainer Videos", "Logo Animations", "2D Animation", "Typography"]
      : ["Commercials", "Event Videos", "Social Clips", "Color Grading"];

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-purple-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Services</span>
        </Link>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center">
            <Icon className="w-7 h-7 text-purple-400" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold">{d(`${key}_title`)}</h1>
            <p className="text-gray-400 mt-1">{t(key)}</p>
          </div>
        </div>

        <div className="space-y-6 text-gray-300 leading-relaxed">
          <p className="text-lg">{d(`${key}_desc1`)}</p>
          <p className="text-lg">{d(`${key}_desc2`)}</p>
        </div>

        <div className="mt-12 p-6 rounded-xl border border-gray-800 bg-stellar-dark-2">
          <h2 className="text-lg font-semibold text-white mb-4">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-gray-300"
              >
                <CheckCircle className="w-5 h-5 text-purple-400 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-xl font-semibold text-white mb-4">
            Interested in this service?
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            Get a Quote
          </Button>
        </div>
      </div>
    </div>
  );
}
