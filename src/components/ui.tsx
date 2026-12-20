"use client";

import Link from "next/link";
import { fragrances, type Fragrance } from "@/lib/content";
import { useLocale } from "@/components/site-provider";
import { trackEvent } from "@/lib/analytics";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{children}</span>;
}

export function SectionHeading({ eyebrow, title, body, align = "left" }: { eyebrow: string; title: string; body?: string; align?: "left" | "center" }) {
  return <div className={`section-heading section-heading-${align}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{body ? <p>{body}</p> : null}</div>;
}

export function StatusPill({ children = "Prototype · Đang đánh giá" }: { children?: React.ReactNode }) {
  return <span className="status-pill"><span className="status-dot" />{children}</span>;
}

export function FragranceCard({ item, index = 0 }: { item: Fragrance; index?: number }) {
  const { locale, t } = useLocale();
  const names = locale === "en" ? ["A quiet floral veil", "The calm of clean woods", "A gentle skin-like glow"] : locale === "ko" ? ["고요한 플로럴 베일", "깨끗한 우디의 차분함", "피부에 머무는 은은함"] : ["Một lớp hoa dịu trên da", "Sự điềm tĩnh của gỗ sạch", "Ánh ấm dịu gần làn da"];
  return (
    <article className={`fragrance-card fragrance-${item.visual}`}>
      <Link href={`/fragrances/${item.slug}`} className="fragrance-card-image" onClick={() => trackEvent("fragrance_card_click", { fragranceSlug: item.slug })} aria-label={`${item.name} – ${t("learnMore")}`}>
        <div className="fragrance-image-grain" />
        <span className="fragrance-index">Nº {item.number}</span>
        <div className="fragrance-card-caption"><span>{item.family}</span><h3>{item.name}</h3><em>{names[index] || item.direction}</em></div>
        <span className="image-arrow">↗</span>
      </Link>
      <div className="fragrance-card-meta"><StatusPill>{t("prototype")}</StatusPill><Link href={`/fragrances/${item.slug}`} className="text-link">{t("learnMore")} <span>↗</span></Link></div>
    </article>
  );
}

export function PrototypeNotice({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  return <div className={`prototype-notice ${compact ? "prototype-notice-compact" : ""}`}><span className="notice-mark">i</span><p>{t("disclaimer")}</p></div>;
}

export function RelatedFragrances({ current }: { current: string }) {
  const related = fragrances.filter((item) => item.slug !== current);
  return <section className="related-section container"><div className="related-heading"><Eyebrow>CONTINUE EXPLORING</Eyebrow><h2>Other expressions</h2></div><div className="related-grid">{related.map((item, index) => <FragranceCard key={item.slug} item={item} index={index} />)}</div></section>;
}
