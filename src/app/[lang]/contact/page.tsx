"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin } from "lucide-react";

const serviceOptions = [
  "Digital Marketing",
  "Web Development",
  "Social Media Design",
  "Print Design",
  "Motion Graphics",
  "Video Editing",
  "Other",
];

export default function ContactPage() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("success");
  };

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold">{t("title")}</h1>
          <p className="mt-4 text-gray-400">{t("subtitle")}</p>
        </div>

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-xl border border-green-500/30 bg-green-500/5 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-green-400" />
            </div>
            <p className="text-lg text-green-300">{t("success")}</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 space-y-5"
            >
              <div>
                <input
                  type="text"
                  placeholder={t("name")}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-stellar-dark-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="email"
                  placeholder={t("email")}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-stellar-dark-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
                <input
                  type="tel"
                  placeholder={t("phone")}
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-stellar-dark-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <div>
                <select
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-stellar-dark-2 text-white focus:outline-none focus:border-purple-500 transition-colors"
                >
                  <option value="">{t("service")}</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s} className="bg-stellar-dark-2">
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <textarea
                  placeholder={t("message")}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-stellar-dark-2 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-500 glow transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {t("send")}
              </button>
            </form>

            <div className="lg:col-span-2 space-y-6">
              <p className="text-sm text-gray-400 mb-4">{t("or")}</p>
              {[
                  { icon: Mail, label: "Email", value: "hello@stellarx.agency" },
                { icon: Phone, label: "Phone", value: "+966 50 000 0000" },
                { icon: MapPin, label: "Location", value: "Saudi Arabia" },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-4 rounded-lg border border-gray-800"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="text-sm text-gray-300">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
