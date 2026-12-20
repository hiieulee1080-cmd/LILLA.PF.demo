"use client";

import { useMemo, useState } from "react";
import { comparisonAxes, fragrances, getFragranceText } from "@/lib/content";
import { Eyebrow, PrototypeNotice } from "@/components/ui";
import { useLocale } from "@/components/site-provider";
import { trackEvent } from "@/lib/analytics";

export default function ComparePage() {
  const { locale } = useLocale();
  const [selected, setSelected] = useState<string[]>(fragrances.map((item) => item.slug));
  const visible = useMemo(() => fragrances.filter((item) => selected.includes(item.slug)), [selected]);
  const labels: Record<string, string> = locale === "en" ? { freshness: "Freshness", sweetness: "Sweetness", floral: "Floral character", woody: "Woody character", warmth: "Warmth", powdery: "Powdery character" } : locale === "ko" ? { freshness: "상쾌함", sweetness: "달콤함", floral: "플로럴", woody: "우디", warmth: "따뜻함", powdery: "파우더리" } : Object.fromEntries(comparisonAxes.map((axis) => [axis.key, axis.label]));
  return <>
    <section className="page-hero page-hero-dark"><div className="container page-hero-inner"><Eyebrow light>AN OLFACTIVE OVERVIEW</Eyebrow><h1>{locale === "vi" ? "Mỗi mùi hương, một tính cách." : "Every fragrance, a different character."}</h1><p>{locale === "vi" ? "Đặt ba prototype cạnh nhau để khám phá sự khác biệt về sắc thái và cảm xúc." : "Place the three prototypes side by side and explore their differences in mood and character."}</p></div></section>
    <section className="container section-pad compare-page">
      <div className="compare-intro"><div><Eyebrow>01 / SELECT THE SCENTS</Eyebrow><h2>{locale === "vi" ? "Chọn mùi để so sánh" : "Choose fragrances to compare"}</h2></div><div className="compare-selectors">{fragrances.map((item) => <label key={item.slug} className={selected.includes(item.slug) ? "selected" : ""}><input type="checkbox" checked={selected.includes(item.slug)} onChange={(event) => { setSelected((current) => event.target.checked ? [...current, item.slug] : current.filter((slug) => slug !== item.slug)); trackEvent("comparison_tool_usage", { fragranceSlug: item.slug, metadata: { action: "toggle_fragrance" } }); }} /><span>{item.number}</span>{item.name}</label>)}</div></div>
      <div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>{locale === "vi" ? "Sắc thái" : "Character"}</th>{visible.map((item) => <th key={item.slug}><span className={`compare-swatch swatch-${item.visual}`} />{item.name}</th>)}</tr></thead><tbody><tr><th>{locale === "vi" ? "Nhóm hương" : "Fragrance family"}</th>{visible.map((item) => <td key={item.slug}>{item.family}</td>)}</tr>{comparisonAxes.map((axis) => <tr key={axis.key}><th>{labels[axis.key]}</th>{visible.map((item) => <td key={item.slug}><div className="compare-meter"><span style={{ width: `${item.comparison[axis.key] * 20}%`, backgroundColor: item.accent }} /></div><small>{item.comparisonWords[axis.key]}</small></td>)}</tr>)}<tr><th>{locale === "vi" ? "Tâm trạng" : "Mood"}</th>{visible.map((item) => <td key={item.slug}>{getFragranceText(item.slug, locale)?.mood}</td>)}</tr></tbody></table></div>
      {visible.length === 0 ? <div className="empty-state">{locale === "vi" ? "Chọn ít nhất một mùi hương để bắt đầu." : "Select at least one fragrance to begin."}</div> : null}
      <div className="compare-note"><Eyebrow>HOW TO READ THIS</Eyebrow><p>{locale === "vi" ? "Các mức độ là mô tả định hướng sáng tạo mang tính chủ quan, dùng để đối chiếu cảm nhận dự kiến. Đây không phải kết quả đo lường khách quan hay cam kết hiệu năng." : "The scales are subjective creative descriptors for comparing intended impressions. They are not objective measurements or performance claims."}</p></div>
    </section>
    <section className="container notice-wrap"><PrototypeNotice /></section>
  </>;
}
