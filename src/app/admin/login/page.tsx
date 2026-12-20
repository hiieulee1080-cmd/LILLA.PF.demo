"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/admin"); router.refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Sign-in failed."); }
    finally { setBusy(false); }
  }
  return <section className="admin-login-wrap"><form className="admin-login form-surface" onSubmit={submit}><span className="eyebrow">CLOUDS IN HEAVEN / ADMIN</span><h1>Research dashboard</h1><p>Administrator sign-in. Access is restricted to approved accounts.</p><label>Email<input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></label><label>Password<input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></label><button className="button button-dark form-submit" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in ↗"}</button><p className="form-message error" aria-live="polite">{message}</p><Link href="/admin" className="text-link">Back to dashboard</Link></form></section>;
}
