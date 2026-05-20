"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import {
  Megaphone,
  Globe,
  Share2,
  Printer,
  Play,
  Film,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

const services = [
  { key: "marketing", icon: Megaphone, href: "/services/marketing" },
  { key: "web", icon: Globe, href: "/services/web-development" },
  { key: "social", icon: Share2, href: "/services/social-media" },
  { key: "print", icon: Printer, href: "/services/print-design" },
  { key: "motion", icon: Play, href: "/services/motion-graphics" },
  { key: "video", icon: Film, href: "/services/video-editing" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  const t = useTranslations("services");

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">{t("title")}</h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map(({ key, icon: Icon, href }) => (
            <motion.div key={key} variants={itemVariants}>
              <Link href={href}>
                <div className="group relative p-6 rounded-xl border border-gray-800 bg-stellar-dark-2 hover:border-purple-500/50 transition-all duration-300 h-full">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                      <Icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {t(key)}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {t(`${key}_desc`)}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
