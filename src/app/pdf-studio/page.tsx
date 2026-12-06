"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download, FileText, Printer, Upload, ShieldCheck } from "lucide-react";

export default function PdfStudio(){
 const [file,setFile]=useState<File|null>(null),[url,setUrl]=useState(""),[message,setMessage]=useState("Choose a PDF to preview it privately in your browser.");
 const frame=useRef<HTMLIFrameElement>(null);
 useEffect(()=>()=>{if(url)URL.revokeObjectURL(url);},[url]);
 function load(f?:File){if(!f)return;if(f.type!=="application/pdf"&&!f.name.toLowerCase().endsWith(".pdf")){setMessage("Please choose a PDF file.");return;}if(f.size>50*1024*1024){setMessage("Choose a PDF smaller than 50 MB for this browser preview.");return;}if(url)URL.revokeObjectURL(url);const next=URL.createObjectURL(f);setFile(f);setUrl(next);setMessage("PDF loaded locally. Use your browser's PDF viewer controls to inspect pages or print.");}
 function download(){if(!url)return;const a=document.createElement("a");a.href=url;a.download=file?.name||"document.pdf";a.click();}
 function print(){try{frame.current?.contentWindow?.print();}catch{setMessage("Use the PDF viewer's print control if the browser blocks printing from this page.");}}
 return <main className="workspace">
  <header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">PDF STUDIO</span></header>
  <section className="workspace-content">
   <div className="workspace-heading"><div className="eyebrow">DOCUMENT WORKSPACE / 06</div><h1>Work with your documents.</h1><p>Open and inspect PDF documents in your browser. Your files are not uploaded to a server.</p></div>
   {!url?<label className="upload-panel pdf-upload"><input type="file" accept="application/pdf,.pdf" onChange={e=>load(e.target.files?.[0])}/><span className="upload-icon"><Upload/></span><strong>Choose a PDF</strong><small>PDF documents · up to 50 MB</small></label>:<>
    <div className="transport"><span><FileText size={16}/> {file?.name} · {((file?.size||0)/1024/1024).toFixed(1)} MB</span><div className="pdf-actions"><button className="dark-action" onClick={download}><Download size={15}/> Download original</button><button className="light-action" onClick={print}><Printer size={15}/> Print</button><label className="small-upload">Replace PDF<input type="file" accept="application/pdf,.pdf" onChange={e=>load(e.target.files?.[0])}/></label></div></div>
    <div className="pdf-preview"><iframe ref={frame} src={url} title="PDF document preview"/></div>
   </>}
   <p role="status" className="status-message">{message}</p>
   <aside className="privacy-note"><ShieldCheck size={17}/><div><b>Private PDF preview</b><p>This first PDF Studio release supports local PDF preview, downloading and browser printing. PDF annotation, page reordering, merge, split and compression are planned next; they are not presented as available until implemented and tested.</p></div></aside>
  </section>
  <footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer>
 </main>;
}
