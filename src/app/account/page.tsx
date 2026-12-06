"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) setSignedIn(true);
        setMessage(data.session ? "Account created. You're signed in." : "Account created. Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setSignedIn(true);
        setMessage("You're signed in. Your cloud workspace is ready.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not complete your request.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
    setSignedIn(false);
    setMessage("You have been signed out.");
  }

  return (
    <main className="min-h-screen bg-[#090b14] text-white flex items-center justify-center p-5">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#151827] p-7 shadow-2xl">
        <Link href="/" className="text-sm text-violet-300 hover:text-white">← Back to Creative Studio</Link>
        <div className="mt-7 mb-6">
          <p className="text-xs font-bold tracking-[.25em] text-violet-300">CREATIVE STUDIO CLOUD</p>
          <h1 className="mt-3 text-3xl font-semibold">{signedIn ? "You're connected" : mode === "signin" ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">Sign in to back up your creative projects privately and access them across devices.</p>
        </div>
        {!signedIn ? <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm text-slate-300">Email
            <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0d1020] px-4 py-3 text-white outline-none focus:border-violet-400" />
          </label>
          <label className="block text-sm text-slate-300">Password
            <input required minLength={6} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="signin"?"current-password":"new-password"} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0d1020] px-4 py-3 text-white outline-none focus:border-violet-400" />
          </label>
          <button disabled={busy} className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50">{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
          <button type="button" onClick={()=>{setMode(mode==="signin"?"signup":"signin");setMessage("");}} className="w-full py-2 text-sm text-violet-300">{mode==="signin"?"New here? Create an account":"Already registered? Sign in"}</button>
        </form> : <button onClick={signOut} className="rounded-xl border border-white/15 px-4 py-3 text-sm hover:bg-white/5">Sign out</button>}
        {message && <p role="status" className="mt-4 rounded-xl border border-violet-400/20 bg-violet-400/10 p-3 text-sm leading-6 text-violet-100">{message}</p>}
        <p className="mt-6 text-xs leading-5 text-slate-500">Your projects are private to your account. Never share your password or secret API keys.</p>
      </section>
    </main>
  );
}
