"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getFragrance, getFragranceText } from "@/lib/content";
import { Eyebrow, PrototypeNotice, RelatedFragrances, StatusPill } from "@/components/ui";
import { useLocale } from "@/components/site-provider";

export default function FragranceDetailPage() {
  const params = useParams<{ slug: string }>();
  const item = getFragrance(params.slug);
  const { locale } = useLocale();
  if (!item) return <section className="container section-pad"><h1>Fragrance not found</h1></section>;
  const text = getFragranceText(params.slug, locale);
  const localStatus = locale === "en" ? "Prototype · Under evaluation" : locale === "ko" ? "프로토타입 · 평가 진행 중" : item.status;
  return <>
    <section className={`detail-hero detail-${item.visual}`}>
      <div className="detail-art" />
      <div className="container detail-hero-content"><Link href="/fragrances" className="breadcrumb">← {locale === "vi" ? "Bộ sưu tập" : "Collection"}</Link><Eyebrow light>FRAGRANCE Nº {item.number} / CLOUDS IN HEAVEN</Eyebrow><h1>{item.name}</h1><p className="detail-direction">{item.direction}</p><StatusPill>{localStatus}</StatusPill><div className="detail-hero-bottom"><span>{item.family}</span><span>DEVELOPMENT JOURNAL · 2027</span></div></div>
    </section>
    <section className="container detail-story section-pad"><div className="detail-story-aside"><Eyebrow>THE IMPRESSION</Eyebrow><span>0{item.number}</span></div><div className="detail-story-main"><h2>{text?.concept}</h2><p>{text?.story}</p><p>{text?.mood}</p></div></section>
    <section className="detail-character"><div className="container detail-character-inner"><div><Eyebrow>OLFACTIVE DIRECTION</Eyebrow><h2>{locale === "vi" ? "Tính cách mùi hương" : "The character"}</h2><p>{locale === "vi" ? "Những sắc thái định hướng cho cảm nhận sáng tạo, không phải kết quả đo lường phòng thí nghiệm." : "Creative descriptors to guide the experience, not laboratory measurements."}</p></div><div className="character-tags">{(text?.character || item.character).map((word) => <span key={word}>{word}</span>)}</div></div></section>
    <section className="container detail-wearing section-pad"><div><Eyebrow>WHEN IT BELONGS</Eyebrow><h2>{locale === "vi" ? "Một khoảnh khắc phù hợp" : "A moment for this scent"}</h2></div><p>{text?.wearing}</p><div className="detail-wearing-cta"><span>{locale === "vi" ? "Đây là một mẫu thử đang được đánh giá." : "This is a prototype under evaluation."}</span><Link href={`/evaluate?fragrance=${item.slug}`} className="button button-dark">{locale === "vi" ? "Đánh giá mùi hương" : "Evaluate this fragrance"} <span>↗</span></Link></div></section>
    <section className="container notice-wrap"><PrototypeNotice /></section>
    <RelatedFragrances current={item.slug} />
  </>;
}
