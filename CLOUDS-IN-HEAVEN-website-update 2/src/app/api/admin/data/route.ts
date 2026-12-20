import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    const { data: admin } = await supabase.from("brand_admins").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!admin) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
    const [registrations, evaluations, events] = await Promise.all([
      supabase.from("research_registrations").select("*").order("created_at", { ascending: false }).limit(5000),
      supabase.from("fragrance_evaluations").select("*").order("created_at", { ascending: false }).limit(5000),
      supabase.from("research_events").select("*").order("created_at", { ascending: false }).limit(10000),
    ]);
    if (registrations.error || evaluations.error || events.error) return NextResponse.json({ error: "Unable to retrieve research data." }, { status: 500 });
    return NextResponse.json({ registrations: registrations.data || [], evaluations: evaluations.data || [], events: events.data || [] });
  } catch {
    return NextResponse.json({ error: "Unable to authenticate or retrieve data." }, { status: 500 });
  }
}
