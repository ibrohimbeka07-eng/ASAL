import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Jar({ color = "#e8a62b", stripe = "#66724e", className }) {
  return (
    <svg className={className} viewBox="0 0 220 340">
      <path d="M40 40H180Q210 85 210 120V295Q210 330 175 330H45Q10 330 10 295V120Q10 85 40 40Z" fill={color} />
      <rect x="28" y="5" width="164" height="42" rx="8" fill="#41462f" />
      <rect x="10" y="135" width="200" height="130" fill="#f5eed8" />
      <rect x="10" y="255" width="200" height="16" fill={stripe} />
      <text x="110" y="190" textAnchor="middle" fontSize="60" fontFamily="Lora, serif" fill="#35392a">asal</text>
      <path d="M65 220L85 205L95 215L115 195L155 220Z" fill="none" stroke={stripe} strokeWidth="2" />
      <text x="110" y="242" textAnchor="middle" fontSize="9" letterSpacing="3" fill="#35392a">TAJIKISTAN · 100%</text>
    </svg>
  );
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-20">
        <div>
          <p className="text-[13px] uppercase tracking-widest">✳ {t("eyebrow")}</p>
          <h1 className="my-9 font-serif text-5xl leading-tight md:text-7xl">{t("title1")} <em className="block text-[#8b6840]">{t("title2")}</em></h1>
          <p className="mb-6 max-w-xl leading-relaxed text-stone-500">{t("heroText")}</p>
          <Link to="/collection" className="inline-flex items-center justify-between gap-12 px-8 py-6 bg-[#3a432f] text-white">{t("open")} <span>↗</span></Link>
          <p className="mt-14 text-[13px] text-stone-500">✳ {t("bees")}</p>
        </div>
        <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-[#e8e6d8] md:min-h-[700px]">
          <p className="text-[13px] uppercase tracking-widest absolute left-9 top-9 max-w-[200px]">{t("cardTitle")}</p>
          <div className="absolute right-8 top-12 z-10 flex h-28 w-28 rotate-12 flex-col items-center justify-center rounded-full border border-[#66724e] text-xs [&>b]:font-serif [&>b]:text-3xl [&>b]:font-normal"><b>100%</b>{t("natural")}</div>
          <div className="absolute top-20 h-96 w-96 rounded-full bg-[#dfca9c]"></div>
          <Jar className="relative mt-20 w-3/5 -rotate-6" />
          <p className="absolute bottom-4 left-8 right-8 flex justify-between whitespace-pre text-[11px]"><span>38° 33′ N  68° 46′ E</span><span>№ 01 / 03</span></p>
        </div>
      </section>

      <ul className="grid border-b py-6 text-center md:grid-cols-3 [&>li]:p-4 border-[#e2ded2]">
        <li>✳ {t("f1")}</li>
        <li>⌁ {t("f2")}</li>
        <li>△ {t("f3")}</li>
      </ul>

      <section className="grid gap-8 py-24 md:grid-cols-[1fr_2fr_auto]">
        <p className="text-[13px] uppercase tracking-widest">{t("origin")}</p>
        <div>
          <h2 className="my-4 font-serif text-3xl md:text-5xl">{t("slow1")} <em className="text-[#8b6840]">{t("slow2")}</em></h2>
          <p className="mb-6 max-w-xl leading-relaxed text-stone-500">{t("slowText")}</p>
          <Link to="/story" className="inline-flex gap-12 border-b border-[#66724e] pb-3">{t("meet")} <span>↗</span></Link>
        </div>
        <span className="hidden text-9xl text-[#8b9078] md:block">✳</span>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 bg-[#e9eadf] px-8 py-11 md:px-12">
        <div>
          <p className="text-[13px] uppercase tracking-widest">{t("collection")}</p>
          <h2 className="my-4 font-serif text-3xl md:text-5xl">{t("banner")}</h2>
        </div>
        <Link to="/collection" className="inline-flex items-center justify-between gap-12 px-8 py-6 border border-[#8b9078]">{t("open")} <span>↗</span></Link>
      </section>
    </>
  );
}