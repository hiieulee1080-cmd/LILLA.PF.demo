export type ResearchEventName =
  | "homepage_visit" | "fragrance_card_click" | "fragrance_detail_view" | "comparison_tool_usage"
  | "testing_page_visit" | "participation_form_started" | "participation_form_submitted"
  | "evaluation_form_started" | "evaluation_form_submitted" | "newsletter_opt_in";

export function trackEvent(eventName: ResearchEventName, details: { fragranceSlug?: string; path?: string; metadata?: Record<string, string | number | boolean> } = {}) {
  const event = { eventName, fragranceSlug: details.fragranceSlug || null, path: details.path || (typeof window !== "undefined" ? window.location.pathname : null), metadata: details.metadata || {}, occurredAt: new Date().toISOString() };
  if (typeof window === "undefined") return;
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "false") {
    try {
      const events = JSON.parse(window.localStorage.getItem("lumea-events") || "[]") as unknown[];
      window.localStorage.setItem("lumea-events", JSON.stringify([...events, event]));
    } catch { /* local research metrics are best-effort in demo mode */ }
    return;
  }
  void fetch("/api/events", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(event), keepalive: true }).catch(() => undefined);
}
