"use client";

import { useEffect, useRef, useState } from "react";
import { fragrances } from "@/lib/content";
import { Eyebrow, PrototypeNotice } from "@/components/ui";
import { useLocale } from "@/components/site-provider";
import { trackEvent } from "@/lib/analytics";

type RatingKey = "pleasantness" | "distinctiveness" | "balance" | "everyday" | "freshness" | "sweetness" | "intensity";
type RatingValue = Record<RatingKey, number | null>;

export default function EvaluatePage() {
  const { locale } = useLocale();
  const vi = locale === "vi";
  const [fragrance, setFragrance] = useState("");
  const [firstImpression, setFirstImpression] = useState("");
  const [ratings, setRatings] = useState<RatingValue>({ pleasantness: null, distinctiveness: null, balance: null, everyday: null, freshness: null, sweetness: null, intensity: null });
  const [development, setDevelopment] = useState("");
  const [character, setCharacter] = useState<string[]>([]);
  const [reexperience, setReexperience] = useState("");
  const [purchaseIntent, setPurchaseIntent] = useState("");
  const [consent, setConsent] = useState(false);
  const startedRef = useRef(false);
  const markStarted = () => { if (!startedRef.current) { startedRef.current = true; trackEvent("evaluation_form_started", { path: "/evaluate", fragranceSlug: fragrance || undefined }); } };
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("fragrance");
    if (value && fragrances.some((item) => item.slug === value)) setFragrance(value);
  }, []);

  function setRating(key: RatingKey, value: number) { setRatings((current) => ({ ...current, [key]: value })); }
  function toggleCharacter(value: string, checked: boolean) { setCharacter((current) => checked ? [...current, value] : current.filter((item) => item !== value)); }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fragrance || !consent) { setStatus("error"); setMessage(vi ? "Hãy chọn mùi đã trải nghiệm và xác nhận đồng ý xử lý phản hồi." : "Choose the fragrance you experienced and confirm consent to process your feedback."); return; }
    setStatus("loading"); setMessage("");
    const record = { fragranceSlug: fragrance, firstImpression, ratings, development, character, reexperience, purchaseIntent, consentResearch: consent, submittedAt: new Date().toISOString() };
    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE !== "false") {
        const current = JSON.parse(localStorage.getItem("lumea-evaluations") || "[]") as unknown[];
        localStorage.setItem("lumea-evaluations", JSON.stringify([...current, record]));
        setMessage(vi ? "Đánh giá đã lưu trong bản demo trên trình duyệt này; chưa được gửi đến CLOUDS IN HEAVEN." : "Your evaluation is stored in this browser's demo only; it has not been sent to CLOUDS IN HEAVEN.");
      } else {
        const response = await fetch("/api/evaluations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to submit evaluation.");
        setMessage(vi ? "Cảm ơn bạn. Đánh giá đã được ghi nhận." : "Thank you. Your evaluation has been recorded.");
      }
      trackEvent("evaluation_form_submitted", { path: "/evaluate", fragranceSlug: fragrance });
      setStatus("success"); setFragrance(""); setFirstImpression(""); setRatings({ pleasantness: null, distinctiveness: null, balance: null, everyday: null, freshness: null, sweetness: null, intensity: null }); setDevelopment(""); setCharacter([]); setReexperience(""); setPurchaseIntent(""); setConsent(false);
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong."); }
  }

  const ratingItems: { key: RatingKey; label: string; low: string; high: string }[] = [
    { key: "pleasantness", label: vi ? "Mức độ dễ chịu" : "Overall pleasantness", low: vi ? "Không dễ chịu" : "Not pleasant", high: vi ? "Rất dễ chịu" : "Very pleasant" },
    { key: "distinctiveness", label: vi ? "Độ khác biệt" : "Distinctiveness", low: vi ? "Không nổi bật" : "Not distinctive", high: vi ? "Rất riêng biệt" : "Very distinctive" },
    { key: "balance", label: vi ? "Độ cân bằng" : "Composition balance", low: vi ? "Mất cân bằng" : "Unbalanced", high: vi ? "Rất cân bằng" : "Very balanced" },
    { key: "everyday", label: vi ? "Mức độ phù hợp dùng hằng ngày" : "Suitability for everyday use", low: vi ? "Không phù hợp" : "Not suitable", high: vi ? "Rất phù hợp" : "Very suitable" },
    { key: "freshness", label: vi ? "Cảm nhận độ tươi mát" : "Perceived freshness", low: vi ? "Rất thấp" : "Very low", high: vi ? "Rất rõ" : "Very pronounced" },
    { key: "sweetness", label: vi ? "Cảm nhận độ ngọt" : "Perceived sweetness", low: vi ? "Rất thấp" : "Very low", high: vi ? "Rất rõ" : "Very pronounced" },
    { key: "intensity", label: vi ? "Cường độ cảm nhận" : "Perceived intensity", low: vi ? "Rất nhẹ" : "Very soft", high: vi ? "Rất mạnh" : "Very strong" },
  ];
  const characterOptions = ["Too weak", "Balanced", "Too strong", "Too sweet", "Too dry", "Too powdery", "Too sharp", "Too floral", "Too synthetic-smelling", "Very pleasant", "Difficult to describe"];
  return <>
    <section className="page-hero page-hero-cream"><div className="container page-hero-inner"><Eyebrow>YOUR EXPERIENCE / CLOUDS IN HEAVEN Nº 01</Eyebrow><h1>{vi ? "Một cảm nhận. Nhiều góc nhìn." : "One experience. Many perspectives."}</h1><p>{vi ? "Không có câu trả lời đúng hay sai. Hãy mô tả mùi hương đúng như cách bạn cảm nhận." : "There are no right or wrong answers. Describe the fragrance as you genuinely experience it."}</p><div className="page-hero-meta"><span>FRAGRANCE EVALUATION</span><span>OPTIONAL RESPONSES</span></div></div></section>
    <section className="container section-pad evaluation-layout"><aside className="evaluation-aside"><Eyebrow>BEFORE YOU BEGIN</Eyebrow><h2>{vi ? "Đánh giá từ trải nghiệm thật." : "Evaluate from real experience."}</h2><p>{vi ? "Hãy hoàn thành biểu mẫu sau khi bạn đã thực sự ngửi một trong các mẫu thử. Nếu chưa trải nghiệm, vui lòng chưa gửi phiếu đánh giá." : "Please complete this form only after you have actually smelled one of the prototypes. If you have not experienced it, please do not submit an evaluation yet."}</p><div className="evaluation-scale-note"><span>1 — 7</span><p>{vi ? "Thang điểm chủ quan: 1 là mức thấp nhất, 7 là mức cao nhất. Bỏ qua câu hỏi không phù hợp với trải nghiệm của bạn." : "Subjective scale: 1 is the lowest, 7 is the highest. Skip questions that do not fit your experience."}</p></div></aside>
      <form className="evaluation-form form-surface" onSubmit={submit} onFocusCapture={markStarted}>
        <div className="form-section-title"><span>01</span><h2>{vi ? "Bạn đã trải nghiệm mùi nào?" : "Which fragrance did you experience?"}</h2></div>
        <label>{vi ? "Chọn prototype" : "Select prototype"} <span className="required-mark">*</span><select required value={fragrance} onChange={(e) => setFragrance(e.target.value)}><option value="">{vi ? "Chọn một mùi hương" : "Choose a fragrance"}</option>{fragrances.map((item) => <option value={item.slug} key={item.slug}>{item.number} — {item.name}</option>)}</select></label>
        <label>{vi ? "Ấn tượng đầu tiên" : "First impression"}<textarea rows={3} value={firstImpression} onChange={(e) => setFirstImpression(e.target.value)} maxLength={1200} placeholder={vi ? "Bạn cảm nhận điều gì đầu tiên?" : "What did you notice first?"} /></label>
        <div className="form-divider" />
        <div className="form-section-title"><span>02</span><h2>{vi ? "Cảm nhận tổng thể" : "Your overall impression"}</h2></div>
        {ratingItems.map((item) => <fieldset className="rating-fieldset" key={item.key}><legend>{item.label}</legend><div className="rating-buttons">{Array.from({ length: 7 }, (_, i) => i + 1).map((value) => <label key={value} className={ratings[item.key] === value ? "active" : ""}><input type="radio" name={item.key} checked={ratings[item.key] === value} onChange={() => setRating(item.key, value)} /><span>{value}</span></label>)}</div><div className="rating-hints"><span>{item.low}</span><span>{item.high}</span></div></fieldset>)}
        <div className="form-divider" />
        <div className="form-section-title"><span>03</span><h2>{vi ? "Mùi hương phát triển ra sao?" : "How did the fragrance develop?"}</h2></div>
        <label>{vi ? "Cảm nhận sau một khoảng thời gian" : "Impression after some time"}<textarea rows={3} value={development} onChange={(e) => setDevelopment(e.target.value)} maxLength={1200} placeholder={vi ? "Điều gì thay đổi? Điều gì còn đọng lại?" : "What changed? What remained?"} /></label>
        <fieldset className="form-fieldset"><legend>{vi ? "Những mô tả nào phù hợp? (Có thể chọn nhiều)" : "Which descriptors fit? (Select any)"}</legend><div className="tag-checkbox-grid">{characterOptions.map((value) => <label key={value} className="tag-checkbox"><input type="checkbox" checked={character.includes(value)} onChange={(e) => toggleCharacter(value, e.target.checked)} /><span>{vi ? ({ "Too weak": "Quá yếu", "Balanced": "Cân bằng", "Too strong": "Quá mạnh", "Too sweet": "Quá ngọt", "Too dry": "Quá khô", "Too powdery": "Quá phấn", "Too sharp": "Quá sắc", "Too floral": "Quá nhiều hoa", "Too synthetic-smelling": "Mùi tổng hợp rõ", "Very pleasant": "Rất dễ chịu", "Difficult to describe": "Khó diễn tả" } as Record<string, string>)[value] : value}</span></label>)}</div></fieldset>
        <div className="form-grid-two"><label>{vi ? "Bạn có muốn trải nghiệm lại?" : "Would you like to experience it again?"}<select value={reexperience} onChange={(e) => setReexperience(e.target.value)}><option value="">{vi ? "Chọn câu trả lời" : "Choose an answer"}</option><option value="yes">{vi ? "Có" : "Yes"}</option><option value="maybe">{vi ? "Có thể" : "Maybe"}</option><option value="no">{vi ? "Không" : "No"}</option></select></label><label>{vi ? "Bạn có cân nhắc mua mùi tương tự sau khi ra mắt?" : "Would you consider a similar scent after launch?"}<select value={purchaseIntent} onChange={(e) => setPurchaseIntent(e.target.value)}><option value="">{vi ? "Chọn câu trả lời" : "Choose an answer"}</option><option value="yes">{vi ? "Có" : "Yes"}</option><option value="maybe">{vi ? "Có thể" : "Maybe"}</option><option value="no">{vi ? "Không" : "No"}</option><option value="unsure">{vi ? "Chưa chắc" : "Not sure"}</option></select></label></div>
        <label className="consent-option evaluation-consent"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required /><span>{vi ? "Tôi đồng ý để CLOUDS IN HEAVEN xử lý nội dung đánh giá này nhằm phục vụ nghiên cứu và phát triển mùi hương." : "I consent to CLOUDS IN HEAVEN processing this evaluation for fragrance research and development."} <b>*</b></span></label>
        <button type="submit" className="button button-dark form-submit" disabled={status === "loading"}>{status === "loading" ? (vi ? "Đang gửi…" : "Submitting…") : (vi ? "Gửi đánh giá" : "Submit evaluation")} <span>↗</span></button>
        <p className={`form-message form-message-large ${status}`} aria-live="polite">{message}</p>
      </form>
    </section>
    <section className="container notice-wrap"><PrototypeNotice /></section>
  </>;
}
