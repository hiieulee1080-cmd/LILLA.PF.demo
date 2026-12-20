"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { fragrances } from "@/lib/content";
import { createClient } from "@/lib/supabase/browser";

type Row = Record<string, unknown>;
type Props = { demo: boolean; initialRegistrations: Row[]; initialEvaluations: Row[]; initialEvents: Row[] };

const asString = (value: unknown) => typeof value === "string" ? value : "";
const asNumber = (value: unknown) => typeof value === "number" && Number.isFinite(value) ? value : null;
const ratingFrom = (row: Row, snake: string, camel?: string) => {
  const direct = field(row, snake, camel || snake);
  if (direct !== undefined && direct !== null) return asNumber(direct);
  const nested = row.ratings && typeof row.ratings === "object" ? row.ratings as Record<string, unknown> : {};
  return asNumber(nested[camel || snake]);
};
const field = (row: Row, snake: string, camel?: string) => row[snake] ?? (camel ? row[camel] : undefined);
const createdAt = (row: Row) => asString(field(row, "created_at", "submittedAt")) || asString(row.occurredAt);
const slugNames = Object.fromEntries(fragrances.map((item) => [item.slug, item.name])) as Record<string, string>;
const matchesDateRange = (row: Row, dateFrom: string, dateTo: string) => {
  const date = createdAt(row).slice(0, 10);
  return (!dateFrom || date >= dateFrom) && (!dateTo || date <= dateTo);
};

const ratingFields = [
  ["pleasantness", "pleasantness", "Độ dễ chịu"],
  ["distinctiveness", "distinctiveness", "Độ khác biệt"],
  ["balance", "balance", "Độ cân bằng"],
  ["freshness", "freshness", "Độ tươi mát"],
  ["sweetness", "sweetness", "Độ ngọt"],
  ["intensity", "intensity", "Cường độ"],
  ["everyday_suitability", "everyday", "Dùng hằng ngày"],
] as const;

export function AdminDashboard({ demo, initialRegistrations, initialEvaluations, initialEvents }: Props) {
  const [registrations, setRegistrations] = useState<Row[]>(initialRegistrations);
  const [evaluations, setEvaluations] = useState<Row[]>(initialEvaluations);
  const [events, setEvents] = useState<Row[]>(initialEvents);
  const [filterSlug, setFilterSlug] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [section, setSection] = useState<"overview" | "registrations" | "evaluations" | "events">("overview");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!demo) return;
    try {
      setRegistrations(JSON.parse(localStorage.getItem("lumea-registrations") || "[]"));
      setEvaluations(JSON.parse(localStorage.getItem("lumea-evaluations") || "[]"));
      setEvents(JSON.parse(localStorage.getItem("lumea-events") || "[]"));
    } catch { setMessage("Local demo data could not be read from this browser."); }
  }, [demo]);

  const filteredRegistrations = useMemo(() => registrations.filter((row) => {
    const interests = (field(row, "fragrance_interests", "fragranceInterests") || []) as string[];
    return matchesDateRange(row, dateFrom, dateTo) && (filterSlug === "all" || interests.includes(filterSlug));
  }), [registrations, filterSlug, dateFrom, dateTo]);
  const filteredEvaluations = useMemo(() => evaluations.filter((row) => matchesDateRange(row, dateFrom, dateTo) && (filterSlug === "all" || field(row, "fragrance_slug", "fragranceSlug") === filterSlug)), [evaluations, filterSlug, dateFrom, dateTo]);
  const filteredEvents = useMemo(() => events.filter((row) => matchesDateRange(row, dateFrom, dateTo) && (filterSlug === "all" || field(row, "fragrance_slug", "fragranceSlug") === filterSlug)), [events, filterSlug, dateFrom, dateTo]);

  const interestCounts = useMemo(() => fragrances.map((fragrance) => ({
    slug: fragrance.slug,
    name: fragrance.name,
    count: filteredRegistrations.filter((row) => ((field(row, "fragrance_interests", "fragranceInterests") || []) as string[]).includes(fragrance.slug)).length,
  })), [filteredRegistrations]);
  const evaluationCounts = useMemo(() => fragrances.map((fragrance) => {
    const records = filteredEvaluations.filter((row) => field(row, "fragrance_slug", "fragranceSlug") === fragrance.slug);
    return { slug: fragrance.slug, name: fragrance.name, count: records.length };
  }), [filteredEvaluations]);
  const averages = useMemo(() => ratingFields.map(([snake, camel, label]) => {
    const values = filteredEvaluations.map((row) => ratingFrom(row, snake, camel)).filter((value): value is number => value !== null);
    return { label, average: values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null, count: values.length };
  }), [filteredEvaluations]);
  const ratingComparison = useMemo(() => fragrances.map((fragrance) => {
    const rows = filteredEvaluations.filter((row) => field(row, "fragrance_slug", "fragranceSlug") === fragrance.slug);
    const averageFor = (key: string) => {
      const values = rows.map((row) => ratingFrom(row, key, key)).filter((value): value is number => value !== null);
      return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
    };
    const purchaseYes = rows.filter((row) => ["yes", "maybe"].includes(asString(field(row, "purchase_intent", "purchaseIntent")))).length;
    return { slug: fragrance.slug, name: fragrance.name, count: rows.length, pleasantness: averageFor("pleasantness"), freshness: averageFor("freshness"), sweetness: averageFor("sweetness"), intensity: averageFor("intensity"), purchaseInterest: rows.length ? Math.round(purchaseYes / rows.length * 100) : null };
  }), [filteredEvaluations]);

  const eventCounts = useMemo(() => {
    const count = (name: string) => filteredEvents.filter((row) => field(row, "event_name", "eventName") === name).length;
    const registrationStart = count("participation_form_started");
    const registrationSubmit = count("participation_form_submitted");
    const evaluationStart = count("evaluation_form_started");
    const evaluationSubmit = count("evaluation_form_submitted");
    return { registrationStart, registrationSubmit, evaluationStart, evaluationSubmit, cardClicks: count("fragrance_card_click"), detailViews: count("fragrance_detail_view"), compareUses: count("comparison_tool_usage"), newsletter: count("newsletter_opt_in"), evaluationRate: evaluationStart ? Math.round((evaluationSubmit / evaluationStart) * 100) : null };
  }, [filteredEvents]);
  const topInterest = [...interestCounts].sort((a, b) => b.count - a.count)[0];
  const ratingValue = (row: Row, key: string) => ratingFrom(row, key, key);

  function downloadCsv(type: "registrations" | "evaluations") {
    const rows = type === "registrations" ? filteredRegistrations : filteredEvaluations;
    const headers = type === "registrations"
      ? ["created_at", "display_name", "email", "contact_phone", "fragrance_interests", "preferred_language", "consent_research"]
      : ["created_at", "fragrance_slug", "first_impression", "pleasantness", "distinctiveness", "balance", "freshness", "sweetness", "intensity", "everyday_suitability", "development_notes", "character_descriptors", "reexperience_intent", "purchase_intent", "consent_research"];
    const escape = (value: unknown) => `"${String(Array.isArray(value) ? value.join("; ") : value ?? "").replaceAll('"', '""')}"`;
    const normalized: Record<string, unknown>[] = rows.map((row): Record<string, unknown> => {
      if (type === "registrations") return {
        ...row, created_at: createdAt(row), display_name: field(row, "display_name", "displayName"),
        contact_phone: field(row, "contact_phone", "contactPhone"),
        fragrance_interests: field(row, "fragrance_interests", "fragranceInterests"),
        preferred_language: field(row, "preferred_language", "preferredLanguage"),
        consent_research: field(row, "consent_research", "consentResearch"),
      };
      const ratings = row.ratings && typeof row.ratings === "object" ? row.ratings as Record<string, unknown> : {};
      return {
        ...row, created_at: createdAt(row), fragrance_slug: field(row, "fragrance_slug", "fragranceSlug"),
        first_impression: field(row, "first_impression", "firstImpression"),
        pleasantness: ratingFrom(row, "pleasantness"), distinctiveness: ratingFrom(row, "distinctiveness"),
        balance: ratingFrom(row, "balance"), freshness: ratingFrom(row, "freshness"), sweetness: ratingFrom(row, "sweetness"),
        intensity: ratingFrom(row, "intensity"), everyday_suitability: ratingFrom(row, "everyday_suitability", "everyday"),
        development_notes: field(row, "development_notes", "development"), character_descriptors: field(row, "character_descriptors", "character"),
        reexperience_intent: field(row, "reexperience_intent", "reexperience"), purchase_intent: field(row, "purchase_intent", "purchaseIntent"),
        liked_most: field(row, "liked_most", "liked"), suggested_change: field(row, "suggested_change", "change"),
        consent_research: field(row, "consent_research", "consentResearch"), ...ratings,
      };
    });
    const csv = [headers.join(","), ...normalized.map((row) => headers.map((header) => escape(row[header])).join(","))].join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = `lumea-${type}-${new Date().toISOString().slice(0, 10)}.csv`; anchor.click(); URL.revokeObjectURL(url);
  }

  async function signOut() {
    if (demo) return;
    try { const supabase = createClient(); await supabase.auth.signOut(); window.location.href = "/admin/login"; }
    catch { setMessage("Unable to sign out. Please refresh and try again."); }
  }

  return <section className="admin-shell">
    <div className="admin-topbar"><div><span className="eyebrow">CLOUDS IN HEAVEN / FRAGRANCE RESEARCH</span><h1>Research dashboard</h1></div><div className="admin-top-actions"><span className={`admin-mode ${demo ? "demo" : "live"}`}>{demo ? "LOCAL DEMO MODE" : "SUPABASE · AUTHORISED"}</span>{!demo ? <button type="button" onClick={signOut} className="admin-signout">Sign out ↗</button> : null}<Link href="/" className="admin-back">Back to website ↗</Link></div></div>
    {demo ? <div className="admin-demo-banner"><strong>Demo data stays in this browser.</strong><span>Registrations and evaluations submitted in demo mode are stored in localStorage on this device only. They are not sent to CLOUDS IN HEAVEN or shared with another browser.</span></div> : null}
    <div className="admin-toolbar"><div className="admin-tabs"><button className={section === "overview" ? "active" : ""} onClick={() => setSection("overview")}>Overview</button><button className={section === "registrations" ? "active" : ""} onClick={() => setSection("registrations")}>Registrations</button><button className={section === "evaluations" ? "active" : ""} onClick={() => setSection("evaluations")}>Evaluations</button><button className={section === "events" ? "active" : ""} onClick={() => setSection("events")}>Events</button></div><div className="admin-filters"><select value={filterSlug} onChange={(e) => setFilterSlug(e.target.value)}><option value="all">All fragrances</option>{fragrances.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select><label>From <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} /></label><label>To <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} /></label><button type="button" onClick={() => { setFilterSlug("all"); setDateFrom(""); setDateTo(""); }}>Reset</button></div></div>
    {message ? <p className="admin-inline-message">{message}</p> : null}

    {section === "overview" ? <>
      <div className="admin-kpis"><article><span>PARTICIPATION REQUESTS</span><strong>{filteredRegistrations.length}</strong><small>Filtered records</small></article><article><span>FRAGRANCE EVALUATIONS</span><strong>{filteredEvaluations.length}</strong><small>Submitted evaluations</small></article><article><span>TOP INTEREST</span><strong className="kpi-top-name">{topInterest && topInterest.count > 0 ? topInterest.name : "—"}</strong><small>{topInterest && topInterest.count > 0 ? `${topInterest.count} selections` : "No selection data yet"}</small></article><article><span>AVG. PLEASANTNESS</span><strong>{averages[0].average === null ? "—" : averages[0].average.toFixed(1)}</strong><small>{averages[0].count} scored responses · scale 1–7</small></article></div>
      <div className="admin-chart-grid"><article className="admin-panel"><div className="admin-panel-heading"><div><span className="eyebrow">01 / INTEREST</span><h2>Fragrance interest</h2></div><small>Selected on participation forms</small></div>{interestCounts.map((item) => <div className="admin-bar-row" key={item.slug}><span>{item.name}</span><div className="admin-bar-track"><span style={{ width: `${interestCounts.some((v) => v.count) ? item.count / Math.max(...interestCounts.map((v) => v.count)) * 100 : 0}%` }} /></div><b>{item.count}</b></div>)}{interestCounts.every((item) => item.count === 0) ? <p className="admin-empty">No participation interest data yet.</p> : null}</article>
        <article className="admin-panel"><div className="admin-panel-heading"><div><span className="eyebrow">02 / EVALUATION</span><h2>Average subjective ratings</h2></div><small>Scale 1–7</small></div>{averages.map((item) => <div className="admin-bar-row" key={item.label}><span>{item.label}</span><div className="admin-bar-track"><span style={{ width: `${item.average ? item.average / 7 * 100 : 0}%` }} /></div><b>{item.average === null ? "—" : item.average.toFixed(1)}</b></div>)}{filteredEvaluations.length === 0 ? <p className="admin-empty">No evaluation ratings yet.</p> : null}</article>
        <article className="admin-panel"><div className="admin-panel-heading"><div><span className="eyebrow">03 / VOLUME</span><h2>Evaluations by fragrance</h2></div><small>Submitted forms</small></div>{evaluationCounts.map((item) => <div className="admin-bar-row" key={item.slug}><span>{item.name}</span><div className="admin-bar-track"><span style={{ width: `${evaluationCounts.some((v) => v.count) ? item.count / Math.max(...evaluationCounts.map((v) => v.count)) * 100 : 0}%` }} /></div><b>{item.count}</b></div>)}{filteredEvaluations.length === 0 ? <p className="admin-empty">No evaluations yet.</p> : null}</article>
        <article className="admin-panel"><div className="admin-panel-heading"><div><span className="eyebrow">04 / COMPARISON</span><h2>Feedback by fragrance</h2></div><small>Subjective average · scale 1–7</small></div><div className="admin-table-scroll"><table className="admin-compare-table"><thead><tr><th>Fragrance</th><th>Pleasant</th><th>Fresh</th><th>Sweet</th><th>Intensity</th><th>Purchase interest*</th></tr></thead><tbody>{ratingComparison.map((row) => <tr key={row.slug}><td>{row.name}<small>{row.count} evaluations</small></td><td>{row.pleasantness === null ? "—" : row.pleasantness.toFixed(1)}</td><td>{row.freshness === null ? "—" : row.freshness.toFixed(1)}</td><td>{row.sweetness === null ? "—" : row.sweetness.toFixed(1)}</td><td>{row.intensity === null ? "—" : row.intensity.toFixed(1)}</td><td>{row.purchaseInterest === null ? "—" : `${row.purchaseInterest}%`}</td></tr>)}</tbody></table></div><p className="admin-footnote">*Share of evaluation forms selecting “yes” or “maybe”; directional only, not a sales forecast.</p></article>
        <article className="admin-panel"><div className="admin-panel-heading"><div><span className="eyebrow">05 / EXPERIENCE</span><h2>Research journey events</h2></div><small>Tracked events</small></div><div className="event-stat-grid"><div><span>Detail views</span><b>{eventCounts.detailViews}</b></div><div><span>Card clicks</span><b>{eventCounts.cardClicks}</b></div><div><span>Comparison views / changes</span><b>{eventCounts.compareUses}</b></div><div><span>Newsletter opt-ins</span><b>{eventCounts.newsletter}</b></div><div><span>Registration starts</span><b>{eventCounts.registrationStart}</b></div><div><span>Registration submissions</span><b>{eventCounts.registrationSubmit}</b></div><div><span>Evaluation starts</span><b>{eventCounts.evaluationStart}</b></div><div><span>Evaluation submissions</span><b>{eventCounts.evaluationSubmit}</b></div></div><p className="admin-footnote">Evaluation form completion: {eventCounts.evaluationRate === null ? "—" : `${eventCounts.evaluationRate}%`} of tracked starts. This is an event-based ratio, not a participant-level cohort measure.</p></article></div>
      <div className="admin-panel admin-recent"><div className="admin-panel-heading"><div><span className="eyebrow">06 / RECENT VOICE</span><h2>Latest open feedback</h2></div><button className="admin-text-action" onClick={() => setSection("evaluations")}>View all ↗</button></div>{filteredEvaluations.filter((row) => field(row, "first_impression", "firstImpression") || field(row, "development_notes", "development")).slice(0, 5).length ? filteredEvaluations.filter((row) => field(row, "first_impression", "firstImpression") || field(row, "development_notes", "development")).slice(0, 5).map((row, index) => <div className="feedback-snippet" key={String(row.id || index)}><span>{slugNames[String(field(row, "fragrance_slug", "fragranceSlug"))] || "Fragrance"}</span><p>{asString(field(row, "first_impression", "firstImpression")) || asString(field(row, "development_notes", "development"))}</p><small>{createdAt(row).slice(0, 10) || "Date unavailable"}</small></div>) : <p className="admin-empty">No written feedback has been submitted yet.</p>}</div>
    </> : null}

    {section === "registrations" ? <div className="admin-panel admin-table-panel"><div className="admin-panel-heading"><div><span className="eyebrow">PARTICIPANT INTEREST</span><h2>Registrations <small>({filteredRegistrations.length})</small></h2></div><button className="button button-dark button-small" onClick={() => downloadCsv("registrations")}>Export CSV ↓</button></div><div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Submitted</th><th>Name</th><th>Contact</th><th>Fragrance interest</th></tr></thead><tbody>{filteredRegistrations.map((row, i) => <tr key={String(row.id || i)}><td>{createdAt(row).slice(0, 10) || "—"}</td><td>{asString(field(row, "display_name", "displayName")) || "—"}</td><td><span>{asString(row.email) || asString(field(row, "contact_phone", "contactPhone")) || "—"}</span>{asString(row.email) && asString(field(row, "contact_phone", "contactPhone")) ? <small className="admin-contact-secondary">{asString(field(row, "contact_phone", "contactPhone"))}</small> : null}</td><td>{((field(row, "fragrance_interests", "fragranceInterests") || []) as string[]).map((slug) => slugNames[slug] || slug).join(" · ")}</td></tr>)}</tbody></table>{filteredRegistrations.length === 0 ? <p className="admin-empty">No participation requests in this filter.</p> : null}</div></div> : null}

    {section === "evaluations" ? <div className="admin-panel admin-table-panel"><div className="admin-panel-heading"><div><span className="eyebrow">FRAGRANCE EXPERIENCE</span><h2>Evaluations <small>({filteredEvaluations.length})</small></h2></div><button className="button button-dark button-small" onClick={() => downloadCsv("evaluations")}>Export CSV ↓</button></div><div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Submitted</th><th>Fragrance</th><th>Pleasantness</th><th>Distinctive</th><th>Freshness</th><th>Sweetness</th><th>Intensity</th><th>Purchase intent</th><th>First impression / development</th></tr></thead><tbody>{filteredEvaluations.map((row, i) => <tr key={String(row.id || i)}><td>{createdAt(row).slice(0, 10) || "—"}</td><td>{slugNames[String(field(row, "fragrance_slug", "fragranceSlug"))] || "—"}</td><td>{ratingValue(row, "pleasantness") ?? "—"}</td><td>{ratingValue(row, "distinctiveness") ?? "—"}</td><td>{ratingValue(row, "freshness") ?? "—"}</td><td>{ratingValue(row, "sweetness") ?? "—"}</td><td>{ratingValue(row, "intensity") ?? "—"}</td><td>{asString(field(row, "purchase_intent", "purchaseIntent")) || "—"}</td><td>{asString(field(row, "first_impression", "firstImpression")) || asString(field(row, "development_notes", "development")) || "—"}</td></tr>)}</tbody></table>{filteredEvaluations.length === 0 ? <p className="admin-empty">No evaluations in this filter.</p> : null}</div></div> : null}

    {section === "events" ? <div className="admin-panel admin-table-panel"><div className="admin-panel-heading"><div><span className="eyebrow">CUSTOMER JOURNEY</span><h2>Tracked events <small>({filteredEvents.length})</small></h2></div><small>Event data contains no direct contact details.</small></div><div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Time</th><th>Event</th><th>Fragrance</th><th>Page</th><th>Metadata</th></tr></thead><tbody>{filteredEvents.map((row, i) => <tr key={String(row.id || i)}><td>{createdAt(row).replace("T", " ").slice(0, 16) || "—"}</td><td>{asString(field(row, "event_name", "eventName"))}</td><td>{slugNames[String(field(row, "fragrance_slug", "fragranceSlug"))] || "—"}</td><td>{asString(row.path) || "—"}</td><td><code>{JSON.stringify(row.metadata || {})}</code></td></tr>)}</tbody></table>{filteredEvents.length === 0 ? <p className="admin-empty">No tracked events yet.</p> : null}</div></div> : null}
    <div className="admin-bottom-note">Small samples are directional only. Do not treat early feedback as statistically conclusive. The dashboard contains private research data and must never be published to the public website.</div>
  </section>;
}
