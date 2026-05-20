import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-gray-800 bg-stellar-dark-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-xl font-bold tracking-tight glow-text">
              StellarX
            </span>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              {t("description")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Quick Links
            </h3>
            <div className="space-y-2">
              {[
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Services
            </h3>
            <div className="space-y-2">
              {[
                "Digital Marketing",
                "Web Development",
                "Social Media Design",
                "Print Design",
                "Motion Graphics",
                "Video Editing",
              ].map((s) => (
                <p key={s} className="text-sm text-gray-400">
                  {s}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} StellarX. {t("rights")}.
          </p>
        </div>
      </div>
    </footer>
  );
}
