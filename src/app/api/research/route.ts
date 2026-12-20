import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { fragrances } from "@/lib/content";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const contactPhone = typeof body.contactPhone === "string" ? body.contactPhone.trim().slice(0, 40) : "";
    const fragranceInterests = Array.isArray(body.fragranceInterests) ? body.fragranceInterests.filter((slug: unknown) => typeof slug === "string" && fragrances.some((item) => item.slug === slug)) : [];
    if (!email && !contactPhone) return NextResponse.json({ error: "An email address or phone number is required." }, { status: 400 });
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    if (contactPhone && contactPhone.replace(/\D/g, "").length < 7) return NextResponse.json({ error: "A valid phone number is required." }, { status: 400 });
    if (body.consentResearch !== true) return NextResponse.json({ error: "Research consent is required." }, { status: 400 });
    if (fragranceInterests.length === 0) return NextResponse.json({ error: "Select at least one fragrance." }, { status: 400 });
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "Research storage is not configured. No data has been saved." }, { status: 503 });
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from("research_registrations").insert({
      display_name: typeof body.displayName === "string" ? body.displayName.slice(0, 80) : null,
      email: email || null,
      contact_phone: contactPhone || null,
      fragrance_interests: fragranceInterests,
      preferred_language: ["vi", "en", "ko"].includes(body.preferredLanguage) ? body.preferredLanguage : "vi",
      consent_research: true,
      consent_updates: false,
    });
    if (error) return NextResponse.json({ error: "We could not save the request. Please try again later." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. No data has been saved." }, { status: 400 });
  }
}
