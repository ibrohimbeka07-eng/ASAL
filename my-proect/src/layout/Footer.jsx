import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mx-auto w-full max-w-[1630px] px-5 md:px-10 mt-20 flex flex-wrap items-center justify-between gap-8 border-t py-11 text-[13px] border-[#e2ded2]">
      <div>
        <Link to="/" className="font-serif text-6xl font-semibold tracking-tighter">asal<sup className="text-3xl font-normal text-[#8b6840]">✳</sup></Link>
        <p>{t("slogan")}</p>
      </div>
      <p className="max-w-[270px] leading-relaxed">{t("study")}</p>
      <div className="flex flex-col gap-3">
        <Link to="/collection">{t("collection")} ↗</Link>
        <Link to="/story">{t("story")} ↗</Link>
        <span>© 2026 ASAL</span>
      </div>
    </footer>
  );
}