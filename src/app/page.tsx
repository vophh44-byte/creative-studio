"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, AudioLines, Check, Clapperboard, Image as ImageIcon, LockKeyhole, Menu, Mic2, ShieldCheck, Sparkles, WandSparkles, X } from "lucide-react";

const tools = [
  { name: "Photo editor", detail: "Retouch, resize and refine images", href: "/photo-editor", icon: ImageIcon, tag: "IMAGE" },
  { name: "Video editor", detail: "Build stories frame by frame", href: "/video-editor", icon: Clapperboard, tag: "VIDEO" },
  { name: "Audio studio", detail: "Shape, trim and export sound", href: "/audio-studio", icon: AudioLines, tag: "AUDIO" },
  { name: "Voice tools", detail: "Record and save your voice", href: "/voice-studio", icon: Mic2, tag: "VOICE" }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("All tools");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleTools = activeTab === "All tools" ? tools : tools.filter(t => t.tag.toLowerCase() === activeTab.toLowerCase());
  return <main className="site-shell">
    <header className="topbar">
      <Link className="brand" href="/"><span className="brand-mark"><span/></span><span>CREATIVE<span className="brand-light">STUDIO</span></span></Link>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}><a href="#tools" onClick={()=>setMenuOpen(false)}>Explore tools</a><a href="#privacy" onClick={()=>setMenuOpen(false)}>Privacy</a><a href="#workflow" onClick={()=>setMenuOpen(false)}>How it works</a></nav>
      <div className="top-actions"><a className="quiet-button" href="#tools">Explore</a><span className="sign-in" title="Account access will be enabled with the private backend">Workspace preview <ArrowUpRight size={14}/></span><button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button></div>
    </header>
    <section className="hero">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE CREATOR’S WORKSPACE</div><h1>Your ideas.<br/><em>Made remarkable.</em></h1><p className="hero-description">A considered space to create, refine and bring every kind of media to life. One studio. Your creative flow.</p><div className="hero-buttons"><a className="primary-button" href="#tools">Explore the studio <ArrowUpRight size={16}/></a><a className="text-button" href="#workflow">Discover the workflow <span>›</span></a></div><div className="hero-proof"><span><LockKeyhole size={14}/> Local-first editing</span><i/><span><Sparkles size={14}/> Built for your browser</span></div></div>
      <div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-panel panel-back"><div className="panel-top"><span/><span/><span/></div><div className="waveform">{Array.from({length:34},(_,i)=><b key={i} style={{height:`${12+((i*17)%48)}px`}}/>)}</div></div><div className="art-panel panel-front"><div className="panel-top"><span className="panel-label">FRAME / 001</span><span className="panel-dot"/></div><div className="art-image"><div className="sun"/><div className="mountain mountain-a"/><div className="mountain mountain-b"/><div className="mountain mountain-c"/></div><div className="panel-bottom"><span>Untitled composition</span><span>00:08</span></div></div><div className="floating-chip chip-a"><WandSparkles size={15}/> Studio tools</div><div className="floating-chip chip-b"><ShieldCheck size={15}/> Files stay on your device</div><div className="art-caption">A NEW WAY TO CREATE <span>—</span> 001</div></div>
    </section>
    <section className="tool-section" id="tools"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> THE TOOLKIT</div><h2>Everything starts <em>here.</em></h2></div><p>From a quick touch-up to a complete production, find your next creative move.</p></div><div className="tool-tabs">{["All tools","Image","Video","Audio","Voice"].map(tab=><button key={tab} className={activeTab===tab?"tab active":"tab"} onClick={()=>setActiveTab(tab)}>{tab}</button>)}</div><div className="tool-grid">{visibleTools.map(({name,detail,href,icon:Icon,tag},index)=><Link className="tool-card" key={name} href={href}><div className="tool-card-top"><span className="tool-icon"><Icon size={21} strokeWidth={1.5}/></span><span className="tool-tag">{tag} / 0{index+1}</span></div><div><h3>{name}</h3><p>{detail}</p></div><div className="tool-card-bottom"><span>Open workspace</span><ArrowUpRight size={17}/></div></Link>)}</div></section>
    <section className="privacy-section" id="privacy"><div className="privacy-symbol"><LockKeyhole size={27} strokeWidth={1.3}/></div><div className="privacy-copy"><div className="eyebrow"><span className="eyebrow-line"/> YOUR WORK, YOURS</div><h2>Privacy is not a feature.<br/><em>It’s the foundation.</em></h2><p>Editing is designed to happen in your browser. This development version does not upload your selected media. Private accounts and cloud saving will be added only with proper per-user access controls.</p></div><div className="privacy-points"><div><Check size={15}/> Local media processing</div><div><Check size={15}/> No public media links</div><div><Check size={15}/> Account storage planned</div><div><Check size={15}/> Data controls planned</div></div></section>
    <section className="workflow-section" id="workflow"><div className="eyebrow"><span className="eyebrow-line"/> A SIMPLER CREATIVE FLOW</div><div className="workflow-grid"><div><span className="step-no">01</span><h3>Bring your media</h3><p>Start with a file from your device. No complicated setup.</p></div><div><span className="step-no">02</span><h3>Make it yours</h3><p>Use focused tools designed to keep the creative process clear.</p></div><div><span className="step-no">03</span><h3>Export with confidence</h3><p>Keep control of your work and choose when to save it.</p></div></div></section>
    <footer className="footer"><Link className="brand" href="/"><span className="brand-mark"><span/></span><span>CREATIVE<span className="brand-light">STUDIO</span></span></Link><span>CREATE WITH INTENTION.</span><span>© 2026 Creative Studio</span></footer>
  </main>;
}
