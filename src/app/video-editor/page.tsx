"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Upload, CheckCircle2, Download, Scissors, LoaderCircle, Play, Pause } from "lucide-react";

type FfmpegInstance = { load:(config:{coreURL:string;wasmURL:string})=>Promise<void>; on:(event:"progress",callback:(data:{progress:number})=>void)=>void; writeFile:(name:string,data:Uint8Array)=>Promise<void>; exec:(args:string[])=>Promise<number>; readFile:(name:string)=>Promise<Uint8Array|string>; deleteFile:(name:string)=>Promise<void>; terminate:()=>void };

export default function VideoStudio(){
 const [file,setFile]=useState<File|null>(null),[url,setUrl]=useState(""),[duration,setDuration]=useState(0),[start,setStart]=useState(0),[end,setEnd]=useState(0),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0),[outputUrl,setOutputUrl]=useState(""),[coreReady,setCoreReady]=useState(false);
 const video=useRef<HTMLVideoElement>(null),objectUrl=useRef(""),outputObjectUrl=useRef(""),ffmpeg=useRef<FfmpegInstance|null>(null),mounted=useRef(true);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;if(objectUrl.current)URL.revokeObjectURL(objectUrl.current);if(outputObjectUrl.current)URL.revokeObjectURL(outputObjectUrl.current);ffmpeg.current?.terminate();};},[]);
 function load(f?:File){if(!f)return;if(!f.type.startsWith("video/")){setMessage("Choose a supported video file.");return;}if(f.size>150*1024*1024){setMessage("This browser editor currently limits source files to 150 MB to reduce memory pressure.");return;}if(objectUrl.current)URL.revokeObjectURL(objectUrl.current);if(outputObjectUrl.current)URL.revokeObjectURL(outputObjectUrl.current);objectUrl.current=URL.createObjectURL(f);setFile(f);setUrl(objectUrl.current);setOutputUrl("");setMessage("");setStart(0);setEnd(0);}
 function seek(time:number){if(video.current)video.current.currentTime=time;}
 const fmt=(n:number)=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,"0")}`;
 async function ensureEngine(){
  if(ffmpeg.current)return ffmpeg.current;
  setMessage("Loading the video engine for the first time (about 30 MB).");
  const [{FFmpeg},{toBlobURL}]=await Promise.all([import("@ffmpeg/ffmpeg"),import("@ffmpeg/util")]);
  const engine=new FFmpeg() as unknown as FfmpegInstance;
  engine.on("progress",({progress:p})=>{if(mounted.current)setProgress(Math.max(0,Math.min(99,Math.round(p*100))));});
  const base="https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/umd";
  await engine.load({coreURL:await toBlobURL(base+"/ffmpeg-core.js","text/javascript"),wasmURL:await toBlobURL(base+"/ffmpeg-core.wasm","application/wasm")});
  ffmpeg.current=engine;setCoreReady(true);return engine;
 }
 async function exportClip(){
  if(!file||!duration)return;
  const clipLength=end-start;
  if(start<0||end>duration||clipLength<0.1){setMessage("Choose a valid clip range of at least 0.1 seconds.");return;}
  setBusy(true);setProgress(0);setMessage("Preparing your private, in-browser export…");
  let inputName="source.mp4";
  try{
   const engine=await ensureEngine();
   const ext=file.name.match(/\.[a-zA-Z0-9]{1,8}$/)?.[0]||".mp4";
   inputName="source"+ext;
   await engine.writeFile(inputName,await (await import("@ffmpeg/util")).fetchFile(file));
   setMessage("Encoding selected clip. Larger videos may take several minutes.");
   const code=await engine.exec(["-ss",start.toFixed(3),"-i",inputName,"-t",clipLength.toFixed(3),"-map","0:v:0","-map","0:a?","-c:v","libx264","-preset","ultrafast","-crf","23","-c:a","aac","-b:a","128k","-movflags","+faststart","-pix_fmt","yuv420p","-sn","-dn","creative-studio-trim.mp4"]);
   if(code!==0)throw new Error("Video encoder returned a non-zero exit code.");
   const data=await engine.readFile("creative-studio-trim.mp4");
   const bytes=typeof data==="string"?new TextEncoder().encode(data):data;
   const blobBytes=new Uint8Array(bytes.byteLength);blobBytes.set(bytes);
   if(outputObjectUrl.current)URL.revokeObjectURL(outputObjectUrl.current);
   outputObjectUrl.current=URL.createObjectURL(new Blob([blobBytes.buffer],{type:"video/mp4"}));
   if(mounted.current){setOutputUrl(outputObjectUrl.current);setProgress(100);setMessage("Your trimmed MP4 is ready to download.");}
   await engine.deleteFile("creative-studio-trim.mp4").catch(()=>{});
   await engine.deleteFile(inputName).catch(()=>{});
  }catch(error){if(mounted.current)setMessage(error instanceof Error?error.message:"The browser could not encode this video. Try a smaller MP4 or WebM file.");}
  finally{if(mounted.current)setBusy(false);}
 }
 return <main className="workspace"><header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">VIDEO STUDIO</span></header><section className="workspace-content"><div className="workspace-heading"><div className="eyebrow">MOTION WORKSPACE / 02</div><h1>Bring your footage to life.</h1><p>Trim a clip and export a new MP4. Video encoding happens locally in your browser.</p></div><div className="editor-stage media-stage">{url?<video ref={video} src={url} controls playsInline onLoadedMetadata={e=>{setDuration(e.currentTarget.duration);setEnd(e.currentTarget.duration);}}/>:<label className="upload-panel"><input type="file" accept="video/*" onChange={e=>load(e.target.files?.[0])}/><span className="upload-icon"><Upload/></span><strong>Choose a video</strong><small>MP4, WebM, MOV and browser-supported formats · up to 500 MB</small></label>}</div>{url&&<><div className="transport"><span>{file?.name} · {(file!.size/1024/1024).toFixed(1)} MB</span><button onClick={()=>seek(start)}><Play size={14}/> Preview selected start</button><label className="small-upload">Replace video<input type="file" accept="video/*" onChange={e=>load(e.target.files?.[0])}/></label></div><div className="trim-panel"><div className="eyebrow">CLIP RANGE / IN & OUT</div><div className="trim-fields"><label>START <b>{fmt(start)} · {start.toFixed(1)}s</b><input type="range" min="0" max={Math.max(0,end-.1)} step=".1" value={start} onChange={e=>setStart(Number(e.target.value))}/></label><label>END <b>{fmt(end)} · {end.toFixed(1)}s</b><input type="range" min={start+.1} max={duration||1} step=".1" value={end} onChange={e=>setEnd(Number(e.target.value))}/></label></div><p>Selected duration: {Math.max(0,end-start).toFixed(1)} seconds. Export re-encodes the selected section as MP4.</p><div className="video-export-row"><button className="dark-action" onClick={()=>void exportClip()} disabled={busy||!duration}><Scissors size={15}/>{busy?"Exporting clip…":"Trim & export MP4"}</button><span>{coreReady?"Video engine loaded":"First export loads the video engine once (~30 MB)"}</span></div>{busy&&<div className="export-progress"><div><span>Encoding</span><b>{progress}%</b></div><progress value={progress} max="100"/></div>}{outputUrl&&<a className="download-result" href={outputUrl} download="creative-studio-trim.mp4"><Download size={15}/> Download trimmed MP4</a>}</div></>}{message&&<p role="status" className="status-message">{message}</p>}<aside className="privacy-note"><CheckCircle2 size={17}/><div><b>Local video processing</b><p>Your source video is read and encoded in this browser. The FFmpeg engine is downloaded from jsDelivr; your media is not uploaded to our server. Video encoding can use significant memory and battery.</p></div></aside></section><footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer></main>;
}
