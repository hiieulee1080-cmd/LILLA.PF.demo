"use client";

import Link from "next/link";
import { fragrances } from "@/lib/content";
import { Eyebrow, FragranceCard, PrototypeNotice, SectionHeading } from "@/components/ui";
import { useLocale } from "@/components/site-provider";

export default function FragrancesPage() {
  const { locale, t } = useLocale();
  return <>
    <section className="page-hero page-hero-cream"><div className="container page-hero-inner"><Eyebrow>THE CLOUDS IN HEAVEN COLLECTION / Nº 01</Eyebrow><h1>{locale === "vi" ? "Ba cách để ký ức tìm thấy hương thơm." : locale === "ko" ? "감정의 세 가지 표현." : "Three ways for memory to find its fragrance."}</h1><p>{t("collectionBody")}</p><div className="page-hero-meta"><span>01 — 03</span><span>{t("prototype").toUpperCase()}</span></div></div></section>
    <section className="container section-pad collection-page-grid"><div className="collection-page-intro"><Eyebrow>{t("collectionEyebrow")}</Eyebrow><h2>{t("collectionTitle")}</h2><p>{locale === "vi" ? "Mỗi mẫu thử là một trang nhỏ trong cuốn sổ hương — có trang còn rất khẽ, có trang trầm sâu, nhưng tất cả đều đang được viết tiếp." : "Each prototype is a page in a fragrance journal — some almost weightless, some quietly deep, all still being written."}</p><Link href="/compare" className="text-link">{t("compare")} <span>↗</span></Link></div><div className="fragrance-grid fragrance-grid-vertical">{fragrances.map((item, index) => <FragranceCard key={item.slug} item={item} index={index} />)}</div></section>
    <section className="container notice-wrap"><PrototypeNotice /></section>
  </>;
}
