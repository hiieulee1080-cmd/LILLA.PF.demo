import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const allowed = new Set(["homepage_visit", "fragrance_card_click", "fragrance_detail_view", "comparison_tool_usage", "testing_page_visit", "participation_form_started", "participation_form_submitted", "evaluation_form_started", "evaluation_form_submitted", "newsletter_opt_in"]);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (typeof body.eventName !== "string" || !allowed.has(body.eventName)) return NextResponse.json({ error: "Invalid event." }, { status: 400 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "Analytics storage is not configured." }, { status: 503 });
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const rawMetadata = body.metadata && typeof body.metadata === "object" && !Array.isArray(body.metadata) ? body.metadata as Record<string, unknown> : {};
    const metadata: Record<string, string | number | boolean> = {};
    for (const key of ["action", "mode", "fragranceCount"]) {
      const value = rawMetadata[key];
      if (typeof value === "string") metadata[key] = value.slice(0, 80);
      else if (typeof value === "number" && Number.isFinite(value)) metadata[key] = value;
      else if (typeof value === "boolean") metadata[key] = value;
    }
    const validFragrance = ["veil-of-winter-blossom", "quiet-masculinity", "osmanthus-skin"].includes(body.fragranceSlug) ? body.fragranceSlug : null;
    const { error } = await supabase.from("research_events").insert({
      event_name: body.eventName,
      fragrance_slug: validFragrance,
      path: typeof body.path === "string" ? body.path.slice(0, 180) : null,
      metadata,
    });
    if (error) return NextResponse.json({ error: "Event was not saved." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid event." }, { status: 400 });
  }
}
