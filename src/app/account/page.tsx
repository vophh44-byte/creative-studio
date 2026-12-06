"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, Cloud, FolderOpen, LogOut, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";
import { deleteCloudProject, listCloudProjects } from "@/lib/cloud-projects";
import { supabase } from "@/lib/supabase";

type CloudProject = Awaited<ReturnType<typeof listCloudProjects>>[number];

export default function AccountPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [loadingProjects, setLoadingProjects] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [projects, setProjects] = useState<CloudProject[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setMessage(error.message);
      setUserEmail(data.session?.user.email ?? "");
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) setUserEmail(session?.user.email ?? "");
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!userEmail) {
      setProjects([]);
      return;
    }
    let active = true;
    setLoadingProjects(true);
    void listCloudProjects()
      .then((items) => { if (active) setProjects(items); })
      .catch((error) => { if (active) setMessage(error instanceof Error ? error.message : "Could not load cloud projects."); })
      .finally(() => { if (active) setLoadingProjects(false); });
    return () => { active = false; };
  }, [userEmail]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage(data.session ? "Account created. You're signed in." : "Account created. Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setMessage("You're signed in. Your private cloud projects are loading.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not complete your request.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setMessage("You have been signed out.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not sign out.");
    } finally {
      setBusy(false);
    }
  }

  async function refreshProjects() {
    setLoadingProjects(true);
    setMessage("");
    try {
      setProjects(await listCloudProjects());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not refresh cloud projects.");
    } finally {
      setLoadingProjects(false);
    }
  }

  async function removeProject(project: CloudProject) {
    if (!window.confirm(`Delete "${project.name}" and its cloud media backup? This cannot be undone.`)) return;
    setDeletingId(project.id);
    setMessage("");
    try {
      await deleteCloudProject(project.id, project.media_path);
      setProjects((items) => items.filter((item) => item.id !== project.id));
      setMessage("Cloud project deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete this cloud project.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <main className="launcher-page">
      <header className="launcher-header">
        <Link href="/" className="launcher-brand">
          <span className="launcher-logo"><Cloud size={25} /></span>
          <span><strong>CREATIVE<span> STUDIO</span></strong><small>Private cloud workspace</small></span>
        </Link>
        <Link href="/" className="text-sm text-violet-200 hover:text-white flex items-center gap-2"><ArrowLeft size={16}/> Back to studios</Link>
      </header>

      <section className="mx-auto w-full max-w-4xl py-12 sm:py-16">
        <div className="mb-8">
          <span className="launcher-eyebrow"><ShieldCheck size={15}/> YOUR PRIVATE WORKSPACE</span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-normal">Cloud <span className="text-violet-300">account.</span></h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">Sign in to manage your private backups. Your projects are protected by account-level database and storage policies.</p>
        </div>

        {!userEmail ? (
          <section className="max-w-lg rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h2 className="text-xl font-medium">{mode === "signin" ? "Welcome back" : "Create your account"}</h2>
            <p className="mt-2 text-sm text-slate-400">Use your email address and a password of at least six characters.</p>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <label className="block text-sm text-slate-300">Email
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0d1020] px-4 py-3 text-white outline-none focus:border-violet-400" />
              </label>
              <label className="block text-sm text-slate-300">Password
                <input required minLength={6} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} className="mt-2 w-full rounded-xl border border-white/10 bg-[#0d1020] px-4 py-3 text-white outline-none focus:border-violet-400" />
              </label>
              <button disabled={busy} className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold hover:bg-violet-500 disabled:opacity-50">{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button>
            </form>
            <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }} className="mt-4 w-full py-2 text-sm text-violet-300">{mode === "signin" ? "New here? Create an account" : "Already registered? Sign in"}</button>
          </section>
        ) : (
          <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="text-xs uppercase tracking-[.2em] text-violet-300">Signed in</div>
                <div className="mt-2 text-sm text-white">{userEmail}</div>
              </div>
              <button onClick={() => void signOut()} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 disabled:opacity-50"><LogOut size={15}/> Sign out</button>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-xl"><FolderOpen size={19} className="text-violet-300"/> Cloud projects</h2>
                <p className="mt-1 text-sm text-slate-400">Private backups saved to your account.</p>
              </div>
              <button onClick={() => void refreshProjects()} disabled={loadingProjects} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-sm text-slate-200 hover:bg-white/5 disabled:opacity-50"><RefreshCw size={14} className={loadingProjects ? "animate-spin" : ""}/> Refresh</button>
            </div>
            {loadingProjects ? <p className="py-10 text-center text-sm text-slate-400">Loading your projects…</p> : projects.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-white/15 px-5 py-10 text-center">
                <Cloud size={26} className="mx-auto text-violet-300"/>
                <p className="mt-3 text-sm text-slate-200">No cloud backups yet</p>
                <p className="mt-2 text-xs leading-6 text-slate-400">Open a photo in Photo Studio and choose “Back up to Supabase cloud” to create your first backup.</p>
                <Link href="/photo-editor/" className="mt-4 inline-flex rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-violet-500">Open Photo Studio</Link>
              </div>
            ) : (
              <ul className="mt-5 divide-y divide-white/10">
                {projects.map((project) => (
                  <li key={project.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-white">{project.name}</div>
                      <div className="mt-1 text-xs text-slate-400">{project.studio.toUpperCase()} · Updated {new Date(project.updated_at).toLocaleString()} · {project.media_path ? "Media backed up" : "Project data only"}</div>
                    </div>
                    <button onClick={() => void removeProject(project)} disabled={deletingId === project.id} aria-label={`Delete ${project.name}`} className="inline-flex items-center gap-2 rounded-lg border border-red-300/20 px-3 py-2 text-xs text-red-200 hover:bg-red-400/10 disabled:opacity-50"><Trash2 size={13}/>{deletingId === project.id ? "Deleting…" : "Delete"}</button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
        {message && <p role="status" className="mt-5 rounded-xl border border-violet-400/20 bg-violet-400/10 p-4 text-sm leading-6 text-violet-100">{message}</p>}
        <p className="mt-7 text-xs leading-6 text-slate-500">Cloud backups are separate from local browser projects. Deleting a cloud backup does not delete your local copy. Never share your password or secret API keys.</p>
      </section>
      <footer className="launcher-footer"><span>CREATIVE STUDIO</span><span>Private by design. Yours to create.</span></footer>
    </main>
  );
}
