"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useLocale } from "@/components/site-provider";
import { fragrances } from "@/lib/content";
import { Eyebrow, PrototypeNotice } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

type FormStatus = "idle" | "loading" | "success" | "error";

type RegistrationForm = {
  displayName: string;
  email: string;
  contactPhone: string;
};

export default function ResearchPage() {
  const { locale } = useLocale();
  const vi = locale === "vi";
  const ko = locale === "ko";
  const [interests, setInterests] = useState<string[]>([]);
  const [researchConsent, setResearchConsent] = useState(false);
  const startedRef = useRef(false);
  const markStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("participation_form_started", { path: "/research" });
    }
  };
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<RegistrationForm>({ displayName: "", email: "", contactPhone: "" });

  function update<K extends keyof RegistrationForm>(key: K, value: RegistrationForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleInterest(slug: string, checked: boolean) {
    setInterests((current) => checked ? [...current, slug] : current.filter((item) => item !== slug));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.email.trim() && !form.contactPhone.trim()) {
      setStatus("error");
      setMessage(vi ? "Vui lòng để lại email hoặc số điện thoại để CLOUDS IN HEAVEN có thể liên hệ." : ko ? "연락을 위해 이메일 또는 전화번호를 남겨 주세요." : "Please leave an email address or phone number so CLOUDS IN HEAVEN can contact you.");
      return;
    }
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setStatus("error");
      setMessage(vi ? "Địa chỉ email chưa hợp lệ. Hãy kiểm tra lại." : "Please check the email address.");
      return;
    }
    if (form.contactPhone.trim() && form.contactPhone.replace(/\D/g, "").length < 7) {
      setStatus("error");
      setMessage(vi ? "Số điện thoại có vẻ chưa đầy đủ. Hãy kiểm tra lại." : "Please check the phone number.");
      return;
    }
    if (!researchConsent) {
      setStatus("error");
      setMessage(vi ? "Vui lòng xác nhận đồng ý tham gia nghiên cứu." : "Please confirm your research participation consent.");
      return;
    }
    if (interests.length === 0) {
      setStatus("error");
      setMessage(vi ? "Hãy chọn ít nhất một mùi hương bạn quan tâm." : "Please select at least one fragrance of interest.");
      return;
    }

    setStatus("loading");
    setMessage("");
    const record = {
      ...form,
      email: form.email.trim().toLowerCase(),
      contactPhone: form.contactPhone.trim(),
      fragranceInterests: interests,
      preferredLanguage: locale,
      consentResearch: researchConsent,
      consentUpdates: false,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE !== "false") {
        const current = JSON.parse(localStorage.getItem("lumea-registrations") || "[]") as unknown[];
        localStorage.setItem("lumea-registrations", JSON.stringify([...current, record]));
        setMessage(vi ? "Đã ghi nhận trong bản demo trên trình duyệt này. Dữ liệu chưa được gửi đến CLOUDS IN HEAVEN." : "Recorded in this browser's demo only. Nothing has been sent to CLOUDS IN HEAVEN.");
      } else {
        const response = await fetch("/api/research", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to submit the request.");
        setMessage(vi ? "Cảm ơn bạn. CLOUDS IN HEAVEN đã nhận được thông tin quan tâm của bạn." : "Thank you. CLOUDS IN HEAVEN has received your expression of interest.");
      }
      trackEvent("participation_form_submitted", { path: "/research", metadata: { fragranceCount: interests.length } });
      setStatus("success");
      setForm({ displayName: "", email: "", contactPhone: "" });
      setInterests([]);
      setResearchConsent(false);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  const copy = {
    title: vi ? "Đăng ký trải nghiệm mùi hương" : ko ? "향 체험 신청" : "Register for a fragrance experience",
    description: vi ? "Nếu bạn muốn trải nghiệm các mẫu hương của CLOUDS IN HEAVEN, hãy để lại email hoặc số điện thoại. Chúng tôi có thể liên hệ khi có đợt thử mùi hoặc buổi trải nghiệm phù hợp." : ko ? "CLOUDS IN HEAVEN의 향을 경험하고 싶으시다면 이메일 또는 전화번호를 남겨 주세요. 시향 샘플이나 체험 기회가 마련되면 연락드릴 수 있습니다." : "Interested in experiencing CLOUDS IN HEAVEN fragrances? Leave your email or phone number. We may contact you when a sample-testing opportunity or an experience session becomes available.",
    sampleNote: vi ? "Đăng ký chỉ thể hiện sự quan tâm, chưa phải xác nhận được nhận mẫu. CLOUDS IN HEAVEN sẽ liên hệ riêng nếu có thể sắp xếp trải nghiệm." : ko ? "신청은 관심 의사 표시이며 샘플 제공을 보장하지 않습니다. 체험을 마련할 수 있을 때 별도로 연락드립니다." : "Registration expresses interest only and does not guarantee a sample. We will contact you separately if an experience can be arranged.",
  };

  return <>
    <section className="page-hero page-hero-dark research-hero">
      <div className="container page-hero-inner">
        <Eyebrow light>CLOUDS IN HEAVEN / RESEARCH PROGRAMME</Eyebrow>
        <h1>{vi ? "BE PART OF THE SCENT." : ko ? "향의 여정에 함께해 주세요." : "BE PART OF THE SCENT."}</h1>
        <p>{vi ? "Mỗi mùi hương bắt đầu từ một ý tưởng. Hình hài cuối cùng được định hình bởi những người thật sự trải nghiệm nó." : ko ? "모든 향은 하나의 아이디어에서 시작됩니다. 향을 직접 경험하는 사람들의 감각이 그 마지막 인상을 완성합니다." : "Every fragrance begins with an idea. Its final character is shaped by the people who experience it."}</p>
        <div className="page-hero-meta"><span>OPEN RESEARCH / 2027–2029</span><span>PLANNED LAUNCH / 2030</span></div>
      </div>
    </section>

    <section className="container section-pad research-overview">
      <div className="research-overview-heading"><Eyebrow>01 / THE STUDY</Eyebrow><h2>{vi ? "Nghiên cứu mùi hương là gì?" : ko ? "향 연구란 무엇인가요?" : "What is the fragrance study?"}</h2></div>
      <div className="research-overview-copy">
        <p>{vi ? "CLOUDS IN HEAVEN đang đánh giá ba mẫu thử trong giai đoạn phát triển. Những cảm nhận thực tế giúp chúng tôi hiểu điều gì tạo dấu ấn và phần nào cần tiếp tục hoàn thiện." : ko ? "CLOUDS IN HEAVEN는 개발 단계의 세 가지 향 프로토타입을 평가하고 있습니다. 실제 경험은 향의 인상과 개선 방향을 이해하는 데 도움이 됩니다." : "CLOUDS IN HEAVEN is evaluating three fragrance prototypes during development. Real impressions help us understand what feels distinctive and what may need refinement."}</p>
        <div className="research-steps">
          <div><span>01</span><strong>{vi ? "Đăng ký quan tâm" : "Register interest"}</strong><small>{vi ? "Để lại một kênh liên hệ." : "Leave one way to reach you."}</small></div>
          <div><span>02</span><strong>{vi ? "Nhận lời mời phù hợp" : "Receive an invitation"}</strong><small>{vi ? "Khi có cơ hội trải nghiệm." : "When an experience is available."}</small></div>
          <div><span>03</span><strong>{vi ? "Trải nghiệm & đánh giá" : "Experience & evaluate"}</strong><small>{vi ? "Chia sẻ cảm nhận chân thật." : "Share your honest impressions."}</small></div>
        </div>
      </div>
    </section>

    <section className="research-form-section">
      <div className="container research-form-layout">
        <div className="research-form-aside">
          <Eyebrow>02 / PARTICIPATE</Eyebrow>
          <h2>{copy.title}</h2>
          <p>{copy.description}</p>
          <div className="research-aside-note"><span>PLEASE NOTE</span><p>{copy.sampleNote}</p></div>
        </div>
        <form className="research-form form-surface" onSubmit={submit} onFocusCapture={markStarted}>
          <label>{vi ? "Tên của bạn (không bắt buộc)" : "Your name (optional)"}
            <input value={form.displayName} onChange={(event) => update("displayName", event.target.value)} maxLength={80} autoComplete="name" placeholder={vi ? "Tên bạn muốn sử dụng" : "The name you prefer"} />
          </label>
          <div className="form-grid-two contact-fields">
            <label>Email
              <input type="text" inputMode="email" autoComplete="email" value={form.email} onChange={(event) => update("email", event.target.value)} maxLength={254} placeholder="name@example.com" />
            </label>
            <label>{vi ? "Số điện thoại" : "Phone number"}
              <input type="tel" inputMode="tel" autoComplete="tel" value={form.contactPhone} onChange={(event) => update("contactPhone", event.target.value)} maxLength={40} placeholder="+82 10 1234 5678" />
            </label>
          </div>
          <p className="contact-hint">{vi ? "Chỉ cần điền email hoặc số điện thoại. Bạn có thể điền cả hai nếu thuận tiện." : "Please provide an email address or phone number. You may leave the other field blank."}</p>
          <fieldset className="form-fieldset">
            <legend>{vi ? "Bạn muốn trải nghiệm mùi hương nào?" : "Which fragrances would you like to experience?"} <span className="required-mark">*</span></legend>
            <div className="form-option-grid">{fragrances.map((item) => <label className={`check-option ${interests.includes(item.slug) ? "selected" : ""}`} key={item.slug}>
              <input type="checkbox" checked={interests.includes(item.slug)} onChange={(event) => toggleInterest(item.slug, event.target.checked)} />
              <span><small>{item.number}</small>{item.name}</span>
            </label>)}</div>
          </fieldset>
          <fieldset className="consent-fieldset">
            <legend>{vi ? "Quyền riêng tư" : "Privacy and consent"}</legend>
            <label className="consent-option"><input type="checkbox" checked={researchConsent} onChange={(event) => setResearchConsent(event.target.checked)} required />
              <span>{vi ? "Tôi đồng ý để CLOUDS IN HEAVEN sử dụng thông tin liên hệ này nhằm xử lý đăng ký và liên hệ về cơ hội trải nghiệm mùi hương." : "I consent to CLOUDS IN HEAVEN using these contact details to process my registration and contact me about fragrance experience opportunities."} <b>*</b></span>
            </label>
          </fieldset>
          <button className="button button-dark form-submit" type="submit" disabled={status === "loading"}>
            {status === "loading" ? (vi ? "Đang gửi…" : "Submitting…") : (vi ? "Đăng ký trải nghiệm" : "Register interest")} <span>↗</span>
          </button>
          <p className={`form-message form-message-large ${status}`} aria-live="polite">{message}</p>
        </form>
      </div>
    </section>

    <section className="container research-evaluate-cta">
      <div><Eyebrow>AFTER THE EXPERIENCE</Eyebrow><h2>{vi ? "Bạn đã trải nghiệm prototype?" : "Have you experienced a prototype?"}</h2><p>{vi ? "Gửi đánh giá sau khi bạn thực sự đã trải nghiệm mùi hương." : "Share an evaluation after you have actually experienced the fragrance."}</p></div>
      <Link href="/evaluate" className="button button-outline">{vi ? "Mở phiếu đánh giá" : "Open evaluation form"} <span>↗</span></Link>
    </section>
    <section className="container notice-wrap"><PrototypeNotice /></section>
  </>;
}
