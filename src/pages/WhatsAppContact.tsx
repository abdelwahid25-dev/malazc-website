import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Globe, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

// Campaign number, separate from the main company number in the translations.
const WHATSAPP_NUMBER = "+966 55 723 8777";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}`;

/** Standalone landing page for social media campaigns, reached only by direct link. */
export default function WhatsAppContact() {
  const { t, language, setLanguage } = useLanguage();
  const nextLanguage = language === "ar" ? "en" : "ar";
  const { pathname } = useLocation();

  React.useEffect(() => {
    document.title = `${t("whatsappText")} | ${t("companyName")}`;

    // Keep only the campaign URL out of search results; /contact is the public page.
    if (pathname !== "/contact/whatsapp") return;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => robots.remove();
  }, [t, pathname]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-slate-950 px-5 py-12 text-center text-white">
      <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white">
        <svg viewBox="0 0 100 100" fill="none" className="h-14 w-14" aria-hidden="true">
          <polygon points="0,0 0,100 47,50" fill="#1E3A8A" />
          <polygon points="100,0 100,100 53,50" fill="#00A651" />
        </svg>
      </span>
      <p className="mt-4 text-lg font-extrabold uppercase">{t("companyName")}</p>
      <p className="text-sm font-semibold text-slate-400">{t("companyNameAlt")}</p>

      <h1 className="mt-10 max-w-md text-3xl font-extrabold leading-snug sm:text-4xl">
        {t("whatsappPageTitle")}
      </h1>
      <p className="mt-4 max-w-sm font-medium leading-7 text-slate-300">
        {t("whatsappPageDesc")}
      </p>

      <a
        href={WHATSAPP_URL}
        className="mt-10 flex w-full max-w-sm items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 py-6 text-xl font-extrabold text-slate-950 shadow-xl shadow-[#25D366]/25 transition-transform hover:-translate-y-0.5 active:scale-95"
      >
        <MessageCircle className="h-8 w-8" />
        {t("whatsappText")}
      </a>
      <p className="mt-4 font-semibold text-slate-400" dir="ltr">
        {WHATSAPP_NUMBER}
      </p>

      <Link
        to="/"
        className="mt-6 flex w-full max-w-sm items-center justify-center gap-3 rounded-2xl border-2 border-slate-600 px-6 py-4 text-lg font-extrabold text-white transition-colors hover:border-white hover:bg-white/10 active:scale-95"
      >
        <Globe className="h-6 w-6" />
        {t("visitWebsite")}
      </Link>

      <button
        type="button"
        onClick={() => setLanguage(nextLanguage)}
        className="mt-4 rounded-md border border-slate-700 px-4 py-2 text-sm font-bold text-slate-300 hover:bg-slate-900"
      >
        {t(nextLanguage === "en" ? "switchToEnglish" : "switchToArabic")}
      </button>
    </main>
  );
}
