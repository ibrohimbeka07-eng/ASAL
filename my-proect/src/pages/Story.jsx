import { useTranslation } from "react-i18next";

export default function Story() {
  const { t } = useTranslation();

  return (
    <section className="pt-14">
      <h1 className="my-9 font-serif text-5xl leading-tight md:text-7xl">{t("roots1")} <em className="block text-[#8b6840]">{t("roots2")}</em></h1>

      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
        <div className="relative [&>p]:absolute [&>p]:bottom-8 [&>p]:left-8 [&>p]:text-xs [&>p]:tracking-widest [&>p]:text-white">
          <svg className="block w-full" viewBox="0 0 730 550">
            <rect width="730" height="550" fill="#e8e0c8" />
            <circle cx="562" cy="137" r="94" fill="#d3aa62" />
            <path d="M0 440L146 292L220 352L409 172L585 348L730 248V550H0Z" fill="#a3aa8e" />
            <path d="M0 324L146 422L322 246L504 434L585 368L730 530V550H0Z" fill="#728163" />
            <path d="M84 550L146 484L226 546L409 359L585 535L730 436V550Z" fill="#4b6049" />
          </svg>
          <p>{t("made")} · 38° 33′ N  68° 46′ E</p>
        </div>
        <div>
          <p className="text-[13px] uppercase tracking-widest">{t("place")}</p>
          <h2 className="my-4 font-serif text-3xl md:text-5xl">{t("respect")}</h2>
          <p className="mb-6 max-w-xl leading-relaxed text-stone-500">{t("p1")}</p>
          <p className="mb-6 max-w-xl leading-relaxed text-stone-500">{t("p2")}</p>
          <p className="font-serif text-5xl italic">asal.</p>
          <small>{t("team")}</small>
        </div>
      </div>

      <ol className="grid gap-8 pt-20 md:grid-cols-3 [&_b]:mb-3 [&_b]:block [&_b]:font-serif [&_b]:text-3xl [&_b]:font-normal [&_b]:text-[#8b6840]">
        <li><b>01</b>{t("s1")}</li>
        <li><b>02</b>{t("s2")}</li>
        <li><b>03</b>{t("s3")}</li>
      </ol>
    </section>
  );
}