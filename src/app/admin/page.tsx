import Link from "next/link";
import { AdminDashboard } from "@/components/admin-dashboard";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";
  if (demoMode) return <AdminDashboard demo initialRegistrations={[]} initialEvaluations={[]} initialEvents={[]} />;
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return <AccessWall title="Admin access" body="Sign in with an authorised CLOUDS IN HEAVEN administrator account to view research data." />;
    const { data: admin } = await supabase.from("brand_admins").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!admin) return <AccessWall title="Access not granted" body="This account is authenticated but is not listed in the brand_admins table." />;
    const [registrations, evaluations, events] = await Promise.all([
      supabase.from("research_registrations").select("*").order("created_at", { ascending: false }).limit(5000),
      supabase.from("fragrance_evaluations").select("*").order("created_at", { ascending: false }).limit(5000),
      supabase.from("research_events").select("*").order("created_at", { ascending: false }).limit(10000),
    ]);
    return <AdminDashboard demo={false} initialRegistrations={registrations.data || []} initialEvaluations={evaluations.data || []} initialEvents={events.data || []} />;
  } catch {
    return <AccessWall title="Admin unavailable" body="Supabase is not configured correctly. Check the server environment and database setup." />;
  }
}

function AccessWall({ title, body }: { title: string; body: string }) {
  return <section className="admin-wall container section-pad"><p className="eyebrow">CLOUDS IN HEAVEN / PRIVATE AREA</p><h1>{title}</h1><p>{body}</p><div className="admin-wall-actions"><Link href="/admin/login" className="button button-dark">Admin sign in ↗</Link><Link href="/">Return to website</Link></div></section>;
}
