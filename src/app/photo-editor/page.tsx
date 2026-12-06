"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Upload, Download, Play, Pause, RotateCcw, RotateCw, Mic, Square, AudioLines, Image as ImageIcon, Video, CheckCircle2 } from "lucide-react";

function Header({title}:{title:string}) { return <header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">{title}</span></header>; }
function Shell({title,children}:{title:string;children:React.ReactNode}) { return <main className="workspace"><Header title={title}/>{children}<footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer></main>; }
function UploadPanel({accept,onFile}:{accept:string;onFile:(f:File)=>void}) { return <label className="upload-panel"><input type="file" accept={accept} onChange={e=>e.target.files?.[0]&&onFile(e.target.files[0])}/><span className="upload-icon"><Upload/></span><strong>Choose a file</strong><small>Browse files on this device</small></label>; }

export default function Editor() {
 const [file,setFile]=useState<File|null>(null);
 const [url,setUrl]=useState("");
 const [message,setMessage]=useState("");
 const [playing,setPlaying]=useState(false);
 const [value,setValue]=useState(100);
 const media=useRef<HTMLVideoElement&HTMLAudioElement>(null);
 const canvas=useRef<HTMLCanvasElement>(null);
 const image=useRef<HTMLImageElement|null>(null);
 const [rotation,setRotation]=useState(0);
 const [range,setRange]=useState([0,0]);
 useEffect(()=>()=>{if(url)URL.revokeObjectURL(url)},[url]);
 const setMedia=(f:File)=>{if(url)URL.revokeObjectURL(url);const u=URL.createObjectURL(f);setFile(f);setUrl(u);setMessage("");};
 const fmt=(n:number)=>{if(!Number.isFinite(n))return "0:00";return `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;};
 const isPhoto=location.pathname.includes("photo-editor"),isAudio=location.pathname.includes("audio-studio");
 useEffect(()=>{
  if(!isPhoto||!url)return;
  const img=new Image();img.onload=()=>{image.current=img;const c=canvas.current;if(!c)return;const t=c.getContext("2d");if(!t)return;c.width=img.naturalWidth;c.height=img.naturalHeight;t.filter=`brightness(${value}%)`;t.drawImage(img,0,0);};img.src=url;
 },[url,isPhoto,value]);
 const exportPhoto=()=>{const c=canvas.current;if(!c)return;c.toBlob(b=>{if(!b)return;const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="creative-studio-edit.png";a.click();URL.revokeObjectURL(a.href);},"image/png");};
 const toggle=()=>{const m=media.current;if(!m)return;if(m.paused){void m.play();setPlaying(true)}else{m.pause();setPlaying(false)}};
 const trimAudio=async()=>{if(!file||!url)return;try{const ctx=new AudioContext();const buffer=await ctx.decodeAudioData(await file.arrayBuffer());const start=Math.max(0,range[0]),end=Math.min(buffer.duration,range[1]||buffer.duration);if(end<=start){setMessage("Select a valid audio range.");await ctx.close();return;}const frames=Math.floor((end-start)*buffer.sampleRate);const channels=buffer.numberOfChannels;const out=new ArrayBuffer(44+frames*channels*2);const v=new DataView(out);const write=(o:number,s:string)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};write(0,"RIFF");v.setUint32(4,36+frames*channels*2,true);write(8,"WAVE");write(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,channels,true);v.setUint32(24,buffer.sampleRate,true);v.setUint32(28,buffer.sampleRate*channels*2,true);v.setUint16(32,channels*2,true);v.setUint16(34,16,true);write(36,"data");v.setUint32(40,frames*channels*2,true);let off=44;for(let i=0;i<frames;i++)for(let c=0;c<channels;c++){const sample=Math.max(-1,Math.min(1,buffer.getChannelData(c)[Math.floor(start*buffer.sampleRate)+i]));v.setInt16(off,sample<0?sample*32768:sample*32767,true);off+=2;}const blob=new Blob([out],{type:"audio/wav"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="creative-studio-trim.wav";a.click();URL.revokeObjectURL(a.href);setMessage("WAV export created.");await ctx.close();}catch{setMessage("This audio format could not be decoded in this browser.");}};
 return <Shell title={isPhoto?"PHOTO STUDIO":isAudio?"AUDIO STUDIO":"VIDEO STUDIO"}>
  <section className="workspace-content"><div className="workspace-heading"><div className="eyebrow">CREATIVE WORKSPACE / 0{isPhoto?1:isAudio?3:2}</div><h1>{isPhoto?"Refine the details.":isAudio?"Shape your sound.":"Bring your footage to life."}</h1><p>Simple tools. Direct control. No media upload.</p></div>
  {isPhoto?<><div className="editor-stage">{url?<canvas ref={canvas} className="photo-canvas"/>:<UploadPanel accept="image/*" onFile={setMedia}/>}</div>{url&&<div className="editor-controls"><label>Brightness <b>{value}%</b><input type="range" min="25" max="200" value={value} onChange={e=>setValue(Number(e.target.value))}/></label><button onClick={()=>setValue(100)}><RotateCcw size={15}/> Reset</button><button onClick={exportPhoto}><Download size={15}/> Export PNG</button><button onClick={()=>{setMedia(file!);setValue(100)}}><Upload size={15}/> Replace</button></div>}</>:<><div className="editor-stage media-stage">{url?(isAudio?<div className="audio-file"><AudioLines size={45}/><b>{file?.name}</b><audio ref={media as React.RefObject<HTMLAudioElement>} src={url} controls onLoadedMetadata={e=>setRange([0,e.currentTarget.duration])}/></div>:<video ref={media as React.RefObject<HTMLVideoElement>} src={url} controls onLoadedMetadata={e=>setRange([0,e.currentTarget.duration])}/>):<UploadPanel accept={isAudio?"audio/*":"video/*"} onFile={setMedia}/>}</div>{url&&<><div className="transport"><button onClick={toggle}>{playing?<Pause size={17}/>:<Play size={17}/>} {playing?"Pause":"Play"}</button><span>{file?.name}</span><button onClick={()=>setMedia(file!)}><Upload size={15}/> Replace</button></div><div className="trim-panel"><div className="eyebrow">CLIP RANGE / IN & OUT</div><div className="trim-fields"><label>START <b>{fmt(range[0])}</b><input type="range" min="0" max={range[1]||1} step=".1" value={range[0]} onChange={e=>setRange([Math.min(Number(e.target.value),range[1]-.1),range[1]])}/></label><label>END <b>{fmt(range[1])}</b><input type="range" min={range[0]+.1} max={media.current?.duration||1} step=".1" value={range[1]} onChange={e=>setRange([range[0],Number(e.target.value)])}/></label></div><p>{isAudio?"Trimmed WAV export is available.":"Preview and select an in/out range. Trimmed video encoding is not available in this build yet."}</p>{isAudio&&<button onClick={()=>void trimAudio()}><Download size={15}/> Export selected range as WAV</button>}</div></>}</>}
 {message&&<p role="status" className="status-message">{message}</p>}
 <aside className="privacy-note"><CheckCircle2 size={17}/><div><b>Private by default</b><p>Files are opened locally in your browser. Nothing is uploaded to an account or public link.</p></div></aside></section>
 </Shell>;
}
