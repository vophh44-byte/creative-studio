"use client";

import Link from "next/link";
import { Clapperboard, Image as ImageIcon, Music2, Mic2, FolderOpen, ArrowUpRight, Sparkles, ShieldCheck, Palette, FileText } from "lucide-react";

const studios = [
  { title: "Photo Editor", description: "Crop, retouch, add text, apply filters and export HD images.", href: "/photo-editor", icon: ImageIcon, tag: "IMAGE STUDIO" },
  { title: "Video Editor", description: "Trim clips, adjust playback and prepare your videos for export.", href: "/video-editor", icon: Clapperboard, tag: "VIDEO STUDIO" },
  { title: "Audio Studio", description: "Work with audio, preview tracks, trim selections and export sound.", href: "/audio-studio", icon: Music2, tag: "AUDIO STUDIO" },
  { title: "Voice Studio", description: "Record your voice, listen back and save your recordings.", href: "/voice-studio", icon: Mic2, tag: "RECORDING STUDIO" },\n  { title: "Graphic Design", description: "Create posters, thumbnails and social graphics with text, images and colour.", href: "/design-studio", icon: Palette, tag: "DESIGN STUDIO" },\n  { title: "PDF Studio", description: "Open, preview, download and print PDF documents privately in your browser.", href: "/pdf-studio", icon: FileText, tag: "DOCUMENT STUDIO" }
];

export default function Home() {
  return (
    <main className="launcher-page">
      <header className="launcher-header">
        <Link href="/" className="launcher-brand">
          <span className="launcher-logo"><Clapperboard size={27} /></span>
          <span><strong>CREATIVE<span> STUDIO</span></strong><small>Make something wonderful</small></span>
        </Link>
        <div className="flex items-center gap-4"><Link href="/account" className="rounded-full border border-violet-400/30 px-4 py-2 text-sm text-violet-200 hover:bg-violet-400/10">Cloud account</Link><div className="launcher-status"><ShieldCheck size={16}/> Private editing</div></div>
      </header>

      <section className="launcher-hero">
        <span className="launcher-eyebrow"><Sparkles size={15}/> YOUR CREATIVE WORKSPACE</span>
        <h1>What would you like<br/><span>to create today?</span></h1>
        <p>Choose a studio to get started. Each editor opens in its own dedicated workspace, with the tools you need in one place.</p>
      </section>

      <section className="launcher-grid" aria-label="Choose a creative studio">
        {studios.map(({title,description,href,icon:Icon,tag}) => (
          <Link href={href} className="launcher-card" key={href}>
            <div className="launcher-card-top"><span className="launcher-card-icon"><Icon size={29}/></span><ArrowUpRight size={21} className="launcher-arrow"/></div>
            <span className="launcher-tag">{tag}</span>
            <h2>{title}</h2>
            <p>{description}</p>
            <span className="launcher-open">Open {title} <ArrowUpRight size={16}/></span>
          </Link>
        ))}
      </section>

      <footer className="launcher-footer">
        <span>CREATIVE STUDIO</span>
        <span>Choose a tool. Create at your pace.</span>
      </footer>
    </main>
  );
}
