"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function CTASection() {
  const t = useTranslations("cta");

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent pointer-events-none" />
      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-10 sm:p-14 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-transparent"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">{t("title")}</h2>
          <p className="mt-4 text-gray-400 text-lg">{t("subtitle")}</p>
          <div className="mt-8">
            <Button href="/contact" variant="primary" size="lg">
              {t("button")}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
