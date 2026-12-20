"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { brand, navigation, type Locale } from "@/lib/content";
import { useLocale } from "@/components/site-provider";
import { trackEvent } from "@/lib/analytics";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label="CLOUDS IN HEAVEN home">CLOUDS IN HEAVEN<span className="wordmark-dot">.</span></Link>
        <button className="mobile-menu" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={pathname === item.href || pathname.startsWith(item.href + "/") ? "active" : ""}>
              {t("nav")[item.key]}
            </Link>
          ))}
          <Link href="/evaluate" className={`nav-feedback ${pathname === "/evaluate" ? "active" : ""}`} onClick={() => setMenuOpen(false)}>{locale === "vi" ? "Gửi đánh giá" : locale === "ko" ? "평가하기" : "Your feedback"}</Link>
        </nav>
        <div className="header-actions">
          <span className="header-stage">IN DEVELOPMENT · 2027</span>
          <select aria-label="Language" className="language-select" value={locale} onChange={(event) => setLocale(event.target.value as Locale)}>
            <option value="vi">VI</option><option value="en">EN</option><option value="ko">KO</option>
          </select>
          <Link className="header-cta" href="/research">{locale === "vi" ? "Tham gia" : locale === "ko" ? "참여하기" : "Take part"}<span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { locale, t } = useLocale();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [message, setMessage] = useState("");
  async function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newsletterConsent) { setStatus("error"); setMessage(locale === "vi" ? "Vui lòng xác nhận đồng ý nhận email cập nhật." : "Please confirm your consent to receive updates."); return; }
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error"); setMessage(locale === "vi" ? "Vui lòng nhập email hợp lệ." : "Please enter a valid email."); return;
    }
    setStatus("loading");
    try {
      if (process.env.NEXT_PUBLIC_DEMO_MODE !== "false") {
        const entries = JSON.parse(localStorage.getItem("lumea-newsletter") || "[]") as string[];
        if (!entries.includes(email.trim().toLowerCase())) entries.push(email.trim().toLowerCase());
        localStorage.setItem("lumea-newsletter", JSON.stringify(entries));
        setMessage(locale === "vi" ? "Đã lưu trong bản demo trên trình duyệt này." : "Saved in this browser's demo environment.");
      } else {
        const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, consentUpdates: true }) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to subscribe.");
        setMessage(locale === "vi" ? "Đăng ký đã được ghi nhận." : "Your subscription has been recorded.");
      }
      trackEvent("newsletter_opt_in", { path: "footer", metadata: { mode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false" ? "demo" : "supabase" } });
      setStatus("success"); setEmail(""); setNewsletterConsent(false);
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-brand-block">
          <span className="eyebrow eyebrow-light">{brand.descriptor}</span>
          <Link href="/" className="footer-wordmark">CLOUDS IN HEAVEN</Link>
          <p>{t("footerLine")}</p>
        </div>
        <div className="footer-updates">
          <span className="eyebrow eyebrow-light">{t("updates")}</span>
          <p>{t("updatesBody")}</p>
          <form className="newsletter-form" onSubmit={subscribe}>
            <label className="sr-only" htmlFor="footer-email">Email</label>
            <input id="footer-email" type="email" autoComplete="email" placeholder={t("emailPlaceholder")} value={email} onChange={(event) => setEmail(event.target.value)} required />
            <button type="submit" disabled={status === "loading"} aria-label={t("subscribe")}>↗</button>
            <label className="newsletter-consent"><input type="checkbox" checked={newsletterConsent} onChange={(event) => setNewsletterConsent(event.target.checked)} /> <span>{locale === "vi" ? "Tôi đồng ý nhận email cập nhật từ CLOUDS IN HEAVEN." : locale === "ko" ? "CLOUDS IN HEAVEN의 이메일 업데이트 수신에 동의합니다." : "I agree to receive email updates from CLOUDS IN HEAVEN."}</span></label>
          </form>
          <p className={`form-message ${status === "success" ? "success" : status === "error" ? "error" : ""}`} aria-live="polite">{message}</p>
          <small>{locale === "vi" ? "Bản xem trước hiện không gửi email tự động. Quy trình hủy đăng ký sẽ được công bố trước khi gửi bản tin chính thức." : "This preview does not send automated emails. An unsubscribe process will be published before any official newsletter is sent."}</small>
        </div>
        <div className="footer-links">
          <span className="eyebrow eyebrow-light">EXPLORE</span>
          <Link href="/fragrances">{t("nav").fragrances}</Link>
          <Link href="/research">{t("nav").research}</Link>
          <Link href="/about">{t("nav").about}</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/admin">Admin</Link>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© {new Date().getFullYear()} {brand.name}. {locale === "vi" ? "Một dự án hương thơm độc lập." : "An independent fragrance project."}</span>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><span className="footer-status">{locale === "vi" ? "Prototype · Chưa mở bán" : "Prototype · Not for sale"}</span></div>
      </div>
    </footer>
  );
}
