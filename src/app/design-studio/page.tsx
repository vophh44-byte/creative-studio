"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download, ImagePlus, Type, Square, Trash2 } from "lucide-react";

type SizeKey = "square" | "story" | "landscape";
const sizes: Record<SizeKey,{label:string;width:number;height:number}> = {
  square:{label:"Square · 1080 × 1080",width:1080,height:1080},
  story:{label:"Story · 1080 × 1920",width:1080,height:1920},
  landscape:{label:"Landscape · 1920 × 1080",width:1920,height:1080},
};

export default function DesignStudio(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const imageRef=useRef<HTMLImageElement|null>(null);\n  const imageUrlRef=useRef("");\n  useEffect(()=>()=>{if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);},[]);
  const [size,setSize]=useState<SizeKey>("square");
  const [background,setBackground]=useState("#f3efe7");
  const [title,setTitle]=useState("Make something\nwonderful.");
  const [subtitle,setSubtitle]=useState("YOUR NEXT BIG IDEA STARTS HERE");
  const [ink,setInk]=useState("#20251f");
  const [accent,setAccent]=useState("#b49a62");
  const [fontSize,setFontSize]=useState(88);
  const [imageName,setImageName]=useState("");
  const [notice,setNotice]=useState("Your design is stored in this browser until you export it.");

  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    const {width,height}=sizes[size];canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext("2d");if(!ctx)return;
    ctx.fillStyle=background;ctx.fillRect(0,0,width,height);
    ctx.fillStyle=accent;ctx.fillRect(width*.08,height*.12,width*.12,12);
    if(imageRef.current){
      const img=imageRef.current;const scale=Math.min(width*.48/img.width,height*.48/img.height);
      const w=img.width*scale,h=img.height*scale;ctx.drawImage(img,width-w-width*.08,height*.2,w,h);
    }
    ctx.fillStyle=ink;ctx.textBaseline="top";ctx.font=`700 ${fontSize}px Arial, sans-serif`;
    const lines=title.split("\n");let y=height*.36;
    for(const line of lines){ctx.fillText(line,width*.08,y,width*.78);y+=fontSize*1.16;}
    ctx.fillStyle=accent;ctx.fillRect(width*.08,y+28,width*.18,8);
    ctx.fillStyle=ink;ctx.font="600 24px Arial, sans-serif";ctx.fillText(subtitle.toUpperCase(),width*.08,y+65,width*.78);
    ctx.font="20px Arial, sans-serif";ctx.globalAlpha=.65;ctx.fillText("CREATIVE STUDIO",width*.08,height*.91);ctx.globalAlpha=1;
  },[size,background,title,subtitle,ink,accent,fontSize,imageName]);

  function addImage(file?:File){if(!file)return;if(!file.type.startsWith("image/")){setNotice("Please choose an image file.");return;}if(file.size>20*1024*1024){setNotice("Choose an image under 20 MB for smooth editing.");return;}if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);const url=URL.createObjectURL(file);imageUrlRef.current=url;const img=new Image();img.onload=()=>{imageRef.current=img;setImageName(file.name);setNotice("Image added to your design.");};img.onerror=()=>{URL.revokeObjectURL(url);setNotice("This image could not be opened.");};img.src=url;}
  function exportPng(){const c=canvasRef.current;if(!c)return;c.toBlob(blob=>{if(!blob){setNotice("Could not export this design.");return;}const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`creative-studio-${size}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);setNotice("PNG design exported.");},"image/png");}
  function clearImage(){imageRef.current=null;if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);imageUrlRef.current="";setImageName("");setNotice("Image removed.");}
  return <main className="workspace">
    <header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">GRAPHIC DESIGN</span></header>
    <section className="workspace-content">
      <div className="workspace-heading"><div className="eyebrow">DESIGN WORKSPACE / 05</div><h1>Design your next idea.</h1><p>Create simple posters, social graphics and thumbnails. Your design is rendered locally in this browser.</p></div>
      <div className="design-studio-layout">
        <aside className="trim-panel design-controls">
          <label className="quality-select">CANVAS SIZE<select value={size} onChange={e=>setSize(e.target.value as SizeKey)}>{Object.entries(sizes).map(([key,v])=><option key={key} value={key}>{v.label}</option>)}</select></label>
          <label className="quality-select">BACKGROUND<input type="color" value={background} onChange={e=>setBackground(e.target.value)}/></label>
          <label className="quality-select">TEXT COLOUR<input type="color" value={ink} onChange={e=>setInk(e.target.value)}/></label>
          <label className="quality-select">ACCENT COLOUR<input type="color" value={accent} onChange={e=>setAccent(e.target.value)}/></label>
          <label className="quality-select"><Type size={14}/> TITLE<textarea value={title} onChange={e=>setTitle(e.target.value)} rows={3}/></label>
          <label className="quality-select">TITLE SIZE · {fontSize}px<input type="range" min="36" max="150" value={fontSize} onChange={e=>setFontSize(Number(e.target.value))}/></label>
          <label className="quality-select">SUBTITLE<input value={subtitle} onChange={e=>setSubtitle(e.target.value)}/></label>
          <label className="small-upload"><ImagePlus size={15}/> Add image<input type="file" accept="image/*" onChange={e=>addImage(e.target.files?.[0])}/></label>
          {imageName&&<button className="light-action" onClick={clearImage}><Trash2 size={14}/> Remove {imageName}</button>}
          <button className="dark-action" onClick={exportPng}><Download size={15}/> Export PNG</button>
        </aside>
        <div className="design-canvas-wrap"><div className="design-canvas-inner"><canvas ref={canvasRef} aria-label="Design preview"/></div><p>{sizes[size].width} × {sizes[size].height} px · PNG export</p></div>
      </div>
      <p role="status" className="status-message">{notice}</p>
      <aside className="privacy-note"><Square size={17}/><div><b>Local design workspace</b><p>Images and design settings stay in this browser. This first version supports text, colours, one image and PNG export; layers, templates and multi-page documents are planned next.</p></div></aside>
    </section>
    <footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer>
  </main>;
}
