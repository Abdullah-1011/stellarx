"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import Button from "@/components/ui/Button";

const placeholderWorks = [
  {
    title: "Brand X Campaign",
    category: "Social Media",
    color: "from-purple-600 to-purple-900",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    color: "from-purple-800 to-indigo-900",
  },
  {
    title: "Product Launch Video",
    category: "Motion Graphics",
    color: "from-purple-700 to-violet-900",
  },
  {
    title: "Corporate Identity",
    category: "Print Design",
    color: "from-purple-500 to-purple-800",
  },
];

export default function PortfolioPreview() {
  const t = useTranslations("portfolio");

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold">{t("title")}</h2>
          <p className="mt-4 text-gray-400">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {placeholderWorks.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-64 rounded-xl overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${work.color} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs text-purple-300 mb-1">{work.category}</p>
                <h3 className="text-lg font-semibold">{work.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button href="/portfolio" variant="secondary">
            {t("viewAll")}
          </Button>
        </div>
      </div>
    </section>
  );
}
