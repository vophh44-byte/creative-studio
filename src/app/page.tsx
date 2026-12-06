"use client";

import Link from "next/link";
import { useState } from "react";
import { AudioLines, Bell, Captions, Clapperboard, Crop, Download, Eraser, Folder, Gauge, Home, Image as ImageIcon, Layers, Menu, Music2, Play, Plus, RotateCw, SlidersHorizontal, Sparkles, Sun, Type, User, WandSparkles, Scissors, Palette, Maximize2 } from "lucide-react";

type Mode = "photo" | "video";
const photoTools = [
  {label:"Crop",icon:Crop,href:"/photo-editor",detail:"Resize & frame"},
  {label:"Adjust",icon:SlidersHorizontal,href:"/photo-editor",detail:"Light & color"},
  {label:"Filters",icon:Palette,href:"/photo-editor",detail:"Creative looks"},
  {label:"Light",icon:Sun,href:"/photo-editor",detail:"Brightness"},
  {label:"Text",icon:Type,href:"/photo-editor",detail:"Add typography"},
  {label:"Effects",icon:WandSparkles,href:"/photo-editor",detail:"Finishing touches"},
  {label:"Rotate",icon:RotateCw,href:"/photo-editor",detail:"Turn & flip"},
  {label:"Remove",icon:Eraser,href:"/photo-editor",detail:"Erase marks"},
  {label:"Trim",icon:Scissors,href:"/video-editor",detail:"Cut a clip"},
  {label:"Speed",icon:Gauge,href:"/video-editor",detail:"Change pace"},
  {label:"Music",icon:Music2,href:"/audio-studio",detail:"Shape sound"},
  {label:"Captions",icon:Captions,href:"/video-editor",detail:"Add subtitles"}
];
const videoTools = [
  {label:"Trim",icon:Scissors,href:"/video-editor",detail:"Cut your clip"},
  {label:"Speed",icon:Gauge,href:"/video-editor",detail:"Change pace"},
  {label:"Filters",icon:Palette,href:"/video-editor",detail:"Set the mood"},
  {label:"Effects",icon:WandSparkles,href:"/video-editor",detail:"Add a style"},
  {label:"Rotate",icon:RotateCw,href:"/video-editor",detail:"Turn & flip"},
  {label:"Music",icon:Music2,href:"/audio-studio",detail:"Add sound"},
  {label:"Captions",icon:Captions,href:"/video-editor",detail:"Subtitles"},
  {label:"Export",icon:Download,href:"/video-editor",detail:"Save your video"}
];

export default function Home() {
  const [mode,setMode]=useState<Mode>("photo");
  const tools=mode==="photo"?photoTools:videoTools;
  return <main className="studio-home">
    <header className="studio-topbar">
      <Link href="/" className="studio-brand"><span className="studio-brand-icon"><Clapperboard size={25}/></span><span><b>CREATIVE<span>STUDIO</span></b><small>Photo & Video Editor Online</small></span></Link>
      <div className="studio-top-actions"><span className="studio-local-pill">LOCAL EDITING</span><Link href="/photo-editor" aria-label="Open photo editor"><Bell size={20}/></Link><Link href="/photo-editor" aria-label="Open editing tools"><Menu size={23}/></Link></div>
    </header>
    <section className="studio-preview-card">
      <div className="studio-preview-image"><div className="studio-sky-glow"/><div className="studio-mosque"><i/><i/><i/><b/><span/><em/><strong/></div><div className="studio-preview-corners"><i/><i/><i/><i/></div><div className="studio-preview-empty"><ImageIcon size={28}/><b>Your creative space</b><span>Choose a photo or video to begin editing</span></div></div>
      <div className="studio-playback"><span className="studio-play"><Play size={19} fill="currentColor"/></span><span>00:00</span><div className="studio-progress"><i/></div><span>{mode==="photo"?"PHOTO":"00:15"}</span><Maximize2 size={19}/></div>
      <div className="studio-timeline"><span className="timeline-arrow">‹</span><div className="timeline-track"><i/><i/><i/><i/><i/><b/></div><span className="timeline-arrow">›</span></div>
    </section>
    <section className="studio-mode-switch" aria-label="Choose editing mode">
      <button className={mode==="photo"?"selected":""} onClick={()=>setMode("photo")}><ImageIcon size={21}/> Photo Edit</button>
      <button className={mode==="video"?"selected":""} onClick={()=>setMode("video")}><Clapperboard size={21}/> Video Edit</button>
    </section>
    <section className="studio-tools-section">
      <div className="studio-tools-heading"><span>TOOLS & CATEGORIES</span><small>{tools.length} tools</small></div>
      <div className="studio-tool-grid">{tools.map(({label,icon:Icon,href,detail})=><Link href={href} key={label} className="studio-tool-tile"><Icon size={27} strokeWidth={1.8}/><b>{label}</b><small>{detail}</small></Link>)}</div>
    </section>
    <Link href={mode==="photo"?"/photo-editor":"/video-editor"} className="studio-export-button"><Download size={23}/> Export / Download</Link>
    <nav className="studio-bottom-nav">
      <Link href="/" className="current"><Home size={23}/><span>Home</span></Link>
      <Link href="/photo-editor"><Folder size={23}/><span>My Edits</span></Link>
      <Link href={mode==="photo"?"/photo-editor":"/video-editor"} className="studio-add"><Plus size={32}/></Link>
      <Link href="/photo-editor"><Layers size={23}/><span>Projects</span></Link>
      <Link href="/voice-studio"><User size={23}/><span>Account</span></Link>
    </nav>
  </main>;
}
