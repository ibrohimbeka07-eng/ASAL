import { Link, NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SelectLang from "../components/SelectLang.jsx";

export default function Header() {
  const { t } = useTranslation();

  const linkClass = ({ isActive }) =>
    "border-b py-2.5 " + (isActive ? "border-[#66724e]" : "border-transparent");

  return (
    <header>
      <div className="flex flex-col items-center justify-center gap-1 bg-[#3a432f] p-3 text-center text-[13px] tracking-wide text-white md:flex-row md:gap-10">
        <span>{t("top1")}</span>
        <span>✳</span>
        <span>{t("made")}</span>
      </div>
      <div className="mx-auto w-full max-w-[1630px] px-5 md:px-10 flex flex-wrap items-center justify-between gap-5 border-b py-7 border-[#e2ded2]">
        <Link to="/" className="font-serif text-6xl font-semibold tracking-tighter">asal<sup className="text-3xl font-normal text-[#8b6840]">✳</sup></Link>
        <nav className="flex gap-5 md:gap-11">
          <NavLink to="/" className={linkClass}>{t("home")}</NavLink>
          <NavLink to="/collection" className={linkClass}>{t("collection")}</NavLink>
          <NavLink to="/story" className={linkClass}>{t("story")}</NavLink>
        </nav>
        <SelectLang />
      </div>
    </header>
  );
}