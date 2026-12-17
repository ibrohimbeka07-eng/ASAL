import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Jar } from "./Home.jsx";

const products = [
  { id: "mountain", color: "#e8a62b", stripe: "#66724e", bg: "#e7e8de" },
  { id: "flower", color: "#f3bf50", stripe: "#b87c43", bg: "#f0e5d4" },
  { id: "forest", color: "#a8742f", stripe: "#665446", bg: "#e2e2d8" },
];

export default function Collection() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState("all");

  const visible = products.filter((item) => filter === "all" || item.id === filter);

  return (
    <section className="pt-20">
      <p className="text-[13px] uppercase tracking-widest">{t("collection")}</p>
      <h1 className="my-9 font-serif text-5xl leading-tight md:text-7xl">{t("taste1")} <em className="block text-[#8b6840]">{t("taste2")}</em></h1>
      <p className="mb-6 max-w-xl leading-relaxed text-stone-500">{t("tasteText")}</p>

      <div className="flex flex-wrap items-center gap-3 border-b py-8 border-[#e2ded2]">
        {["all", "mountain", "flower", "forest"].map((key) => (
          <button
            key={key}
            className={"cursor-pointer border px-6 py-3 " + (filter === key ? "bg-[#3a432f] text-white" : "border-[#d8d5c8]")}
            onClick={() => setFilter(key)}
          >
            {t(key)}
          </button>
        ))}
        <span className="ml-auto text-[13px]">{t("count")}: {visible.length}</span>
      </div>

      <div className="grid gap-8 pt-9 md:grid-cols-3">
        {visible.map((item) => (
          <article key={item.id} className="p-6 transition hover:-translate-y-1.5" style={{ background: item.bg }}>
            <p className="text-[13px] uppercase tracking-widest">{t(item.id + "Tag")}</p>
            <Jar color={item.color} stripe={item.stripe} className="mx-auto my-8 block w-1/2" />
            <h3 className="font-serif text-3xl">{t(item.id)}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}