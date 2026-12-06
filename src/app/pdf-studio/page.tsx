"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import { ArrowLeft, Download, FileText, Printer, Upload, ShieldCheck, RotateCw, Scissors, Combine } from "lucide-react";

function parsePageRange(value:string,total:number):number[]{
 const pages=new Set<number>();
 for(const part of value.split(",")){
  const trimmed=part.trim();if(!trimmed)continue;
  const match=trimmed.match(/^(\\d+)(?:\\s*-\\s*(\\d+))?$/);if(!match)throw new Error("Use a page range such as 1-3,5.");
  const start=Number(match[1]),end=Number(match[2]||match[1]);
  if(start<1||end<start||end>total)throw new Error(`Page numbers must be between 1 and ${total}.`);
  for(let page=start;page<=end;page++)pages.add(page-1);
 }
 if(!pages.size)throw new Error("Enter at least one page number.");
 return [...pages].sort((a,b)=>a-b);
}
function savePdf(bytes:Uint8Array,name:string){const blob=new Blob([bytes as BlobPart],{type:"application/pdf"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();window.setTimeout(()=>URL.revokeObjectURL(url),2000);}

export default function PdfStudio(){
 const [file,setFile]=useState<File|null>(null),[url,setUrl]=useState(""),[pageCount,setPageCount]=useState(0);
 const [message,setMessage]=useState("Choose a PDF to preview and edit privately in your browser.");
 const [range,setRange]=useState("1-1"),[busy,setBusy]=useState(false),[mergeFiles,setMergeFiles]=useState<File[]>([]);
 const frame=useRef<HTMLIFrameElement>(null);
 useEffect(()=>()=>{if(url)URL.revokeObjectURL(url);},[url]);
 async function load(f?:File){
  if(!f)return;if(f.type!=="application/pdf"&&!f.name.toLowerCase().endsWith(".pdf")){setMessage("Please choose a PDF file.");return;}
  if(f.size>50*1024*1024){setMessage("Choose a PDF smaller than 50 MB.");return;}
  setBusy(true);try{const bytes=await f.arrayBuffer();const doc=await PDFDocument.load(bytes,{ignoreEncryption:false});const next=URL.createObjectURL(f);setUrl(next);setFile(f);setPageCount(doc.getPageCount());setRange(`1-${doc.getPageCount()}`);setMessage(`PDF loaded locally · ${doc.getPageCount()} pages.`);}catch(error){setMessage(error instanceof Error?error.message:"This PDF could not be opened. It may be encrypted or damaged.");}finally{setBusy(false);}
 }
 function download(){if(!url)return;const a=document.createElement("a");a.href=url;a.download=file?.name||"document.pdf";a.click();}
 function print(){try{frame.current?.contentWindow?.print();}catch{setMessage("Use the PDF viewer's print control if the browser blocks printing from this page.");}}
 async function rotate(){if(!file||busy)return;setBusy(true);try{const doc=await PDFDocument.load(await file.arrayBuffer());doc.getPages().forEach(page=>page.setRotation(degrees((page.getRotation().angle+90)%360)));const bytes=await doc.save();savePdf(bytes,"rotated-"+file.name);setMessage("Rotated every page clockwise. The edited PDF has been downloaded.");}catch(error){setMessage(error instanceof Error?error.message:"Could not rotate this PDF.");}finally{setBusy(false);}}
 async function split(){if(!file||busy)return;setBusy(true);try{const source=await PDFDocument.load(await file.arrayBuffer());const indices=parsePageRange(range,source.getPageCount());const output=await PDFDocument.create();const copied=await output.copyPages(source,indices);copied.forEach(page=>output.addPage(page));savePdf(await output.save(),"split-"+file.name);setMessage(`Exported ${indices.length} selected page(s) as a new PDF.`);}catch(error){setMessage(error instanceof Error?error.message:"Could not split this PDF.");}finally{setBusy(false);}}
 async function merge(){if(!file||busy)return;const selected=mergeFiles.filter(item=>item!==file);if(!selected.length){setMessage("Choose at least one additional PDF to merge.");return;}if(selected.some(item=>item.size>50*1024*1024)||selected.reduce((sum,item)=>sum+item.size,0)+file.size>100*1024*1024){setMessage("Keep the total merge size under 100 MB.");return;}setBusy(true);try{const output=await PDFDocument.create();for(const item of [file,...selected]){if(item.type!=="application/pdf"&&!item.name.toLowerCase().endsWith(".pdf"))throw new Error(`${item.name} is not a PDF file.`);const source=await PDFDocument.load(await item.arrayBuffer());const pages=await output.copyPages(source,source.getPageIndices());pages.forEach(page=>output.addPage(page));}savePdf(await output.save(),"merged-document.pdf");setMessage(`Merged ${selected.length+1} PDFs into one document.`);}catch(error){setMessage(error instanceof Error?error.message:"Could not merge these PDFs. Check that they are not encrypted or damaged.");}finally{setBusy(false);}}
 return <main className="workspace">
  <header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">PDF STUDIO</span></header>
  <section className="workspace-content">
   <div className="workspace-heading"><div className="eyebrow">DOCUMENT WORKSPACE / 06</div><h1>Work with your documents.</h1><p>Preview, split, rotate and merge PDF documents locally. Your files are processed in this browser.</p></div>
   {!url?<label className="upload-panel pdf-upload"><input type="file" accept="application/pdf,.pdf" onChange={e=>load(e.target.files?.[0])}/><span className="upload-icon"><Upload/></span><strong>Choose a PDF</strong><small>PDF documents · up to 50 MB</small></label>:<>
    <div className="transport"><span><FileText size={16}/> {file?.name} · {((file?.size||0)/1024/1024).toFixed(1)} MB · {pageCount} pages</span><div className="pdf-actions"><button className="dark-action" onClick={download}><Download size={15}/> Download original</button><button className="light-action" onClick={print}><Printer size={15}/> Print</button><label className="small-upload">Replace PDF<input type="file" accept="application/pdf,.pdf" onChange={e=>load(e.target.files?.[0])}/></label></div></div>
    <div className="pdf-preview"><iframe ref={frame} src={url} title="PDF document preview"/></div>
    <div className="pdf-tools-grid">
     <section className="pdf-tool-card"><Scissors size={19}/><h3>Extract pages</h3><p>Save selected pages as a separate PDF.</p><label>PAGE RANGE<input value={range} onChange={e=>setRange(e.target.value)} placeholder="1-3,5"/></label><small>Example: 1-3,5 extracts pages 1, 2, 3 and 5.</small><button className="dark-action" disabled={busy} onClick={split}> {busy?"Working…":"Extract pages"}</button></section>
     <section className="pdf-tool-card"><RotateCw size={19}/><h3>Rotate pages</h3><p>Rotate every page 90° clockwise and download a new PDF.</p><button className="dark-action" disabled={busy} onClick={rotate}>{busy?"Working…":"Rotate all pages"}</button></section>
     <section className="pdf-tool-card"><Combine size={19}/><h3>Merge PDFs</h3><p>Append other PDFs after the currently open document.</p><label className="small-upload">Choose additional PDFs<input type="file" accept="application/pdf,.pdf" multiple onChange={e=>setMergeFiles(Array.from(e.target.files||[]))}/></label>{mergeFiles.length>0&&<small>{mergeFiles.length} additional file(s) selected</small>}<button className="dark-action" disabled={busy||mergeFiles.length===0} onClick={merge}>{busy?"Working…":"Merge and download"}</button></section>
    </div>
   </>}
   <p role="status" className="status-message">{busy?"Processing PDF locally…":message}</p>
   <aside className="privacy-note"><ShieldCheck size={17}/><div><b>Private PDF workspace</b><p>Preview, download, print, extract selected pages, rotate all pages and merge PDFs are available. Files stay in your browser and are not uploaded. Annotation, compression and page reordering are future improvements. Encrypted or unusually complex PDFs may not be supported.</p></div></aside>
  </section>
  <footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer>
 </main>;
}
