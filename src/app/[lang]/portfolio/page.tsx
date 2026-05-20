"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const categories = ["All", "Social Media", "Web", "Motion", "Print", "Video"];

const works = [
  { title: "Brand X Campaign", category: "Social Media", color: "from-purple-600 to-purple-900" },
  { title: "E-Commerce Platform", category: "Web", color: "from-purple-800 to-indigo-900" },
  { title: "Product Launch Video", category: "Motion", color: "from-purple-700 to-violet-900" },
  { title: "Corporate Identity", category: "Print", color: "from-purple-500 to-purple-800" },
  { title: "Social Media Reel", category: "Video", color: "from-fuchsia-700 to-purple-900" },
  { title: "Restaurant Website", category: "Web", color: "from-indigo-700 to-purple-800" },
  { title: "Brand Guidelines", category: "Print", color: "from-purple-900 to-violet-800" },
  { title: "Motion Reel 2026", category: "Motion", color: "from-violet-700 to-fuchsia-900" },
  { title: "Product Photography", category: "Social Media", color: "from-purple-600 to-indigo-800" },
  { title: "Event Video", category: "Video", color: "from-fuchsia-800 to-purple-700" },
  { title: "Packaging Design", category: "Print", color: "from-indigo-800 to-purple-600" },
  { title: "Explainer Video", category: "Motion", color: "from-purple-800 to-fuchsia-700" },
];

export default function PortfolioPage() {
  const t = useTranslations("portfolio");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? works
    : works.filter((w) => w.category === activeCategory);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold">{t("title")}</h1>
          <p className="mt-4 text-gray-400">{t("subtitle")}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-purple-600 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((work, i) => (
            <motion.div
              key={work.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group relative h-64 rounded-xl overflow-hidden cursor-pointer"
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
        </motion.div>
      </div>
    </div>
  );
}
