"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download, ImagePlus, Type, Square, Trash2, Plus, Layers, ChevronUp, ChevronDown, Save, FolderOpen } from "lucide-react";

type SizeKey = "square" | "story" | "landscape";
type TemplateKey = "editorial" | "story" | "thumbnail";
type Layer = { id:number; name:string; kind:"text"|"shape"; text:string; x:number; y:number; width:number; height:number; color:string; fontSize:number; visible:boolean };
const sizes:Record<SizeKey,{label:string;width:number;height:number}> = {
 square:{label:"Square · 1080 × 1080",width:1080,height:1080},
 story:{label:"Story · 1080 × 1920",width:1080,height:1920},
 landscape:{label:"Landscape · 1920 × 1080",width:1920,height:1080},
};
const templates:Record<TemplateKey,{label:string;size:SizeKey;background:string;layers:Layer[]}>={
 editorial:{label:"Editorial poster",size:"square",background:"#f3efe7",layers:[
  {id:1,name:"Main heading",kind:"text",text:"Make something\\nwonderful.",x:86,y:390,width:820,height:260,color:"#20251f",fontSize:88,visible:true},
  {id:2,name:"Accent bar",kind:"shape",text:"",x:86,y:315,width:130,height:12,color:"#b49a62",fontSize:0,visible:true},
  {id:3,name:"Subtitle",kind:"text",text:"YOUR NEXT BIG IDEA STARTS HERE",x:86,y:730,width:820,height:50,color:"#20251f",fontSize:24,visible:true},
  {id:4,name:"Studio signature",kind:"text",text:"CREATIVE STUDIO",x:86,y:970,width:820,height:40,color:"#20251f",fontSize:20,visible:true},
 ]},
 story:{label:"Social story",size:"story",background:"#f0e9df",layers:[
  {id:1,name:"Main heading",kind:"text",text:"A moment\\nto remember.",x:76,y:560,width:900,height:280,color:"#20251f",fontSize:92,visible:true},
  {id:2,name:"Accent bar",kind:"shape",text:"",x:76,y:475,width:150,height:14,color:"#b49a62",fontSize:0,visible:true},
  {id:3,name:"Subtitle",kind:"text",text:"YOUR STORY STARTS HERE",x:76,y:900,width:900,height:60,color:"#20251f",fontSize:28,visible:true},
  {id:4,name:"Studio signature",kind:"text",text:"CREATIVE STUDIO",x:76,y:1780,width:900,height:50,color:"#20251f",fontSize:22,visible:true},
 ]},
 thumbnail:{label:"Video thumbnail",size:"landscape",background:"#e9e6df",layers:[
  {id:1,name:"Main heading",kind:"text",text:"THE BIG\\nIDEA",x:90,y:300,width:1000,height:300,color:"#20251f",fontSize:112,visible:true},
  {id:2,name:"Accent bar",kind:"shape",text:"",x:90,y:220,width:170,height:16,color:"#b49a62",fontSize:0,visible:true},
  {id:3,name:"Subtitle",kind:"text",text:"A NEW VIDEO",x:90,y:700,width:1000,height:60,color:"#20251f",fontSize:34,visible:true},
  {id:4,name:"Studio signature",kind:"text",text:"CREATIVE STUDIO",x:90,y:990,width:1000,height:40,color:"#20251f",fontSize:22,visible:true},
 ]}
};

export default function DesignStudio(){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 const projectInputRef=useRef<HTMLInputElement>(null);
 const imageRef=useRef<HTMLImageElement|null>(null);
 const imageUrlRef=useRef("");
 const nextId=useRef(5);
 const dragRef=useRef<{id:number;startX:number;startY:number;layerX:number;layerY:number}|null>(null);
 const [size,setSize]=useState<SizeKey>("square");
 const [template,setTemplate]=useState<TemplateKey>("editorial");
 const [background,setBackground]=useState("#f3efe7");
 const [layers,setLayers]=useState<Layer[]>(()=>templates.editorial.layers.map(layer=>({...layer})));
 const [selected,setSelected]=useState(2);
 const [imageName,setImageName]=useState("");
 const [notice,setNotice]=useState("Add text or shapes, select a layer and drag it on the canvas.");
 const active=layers.find(layer=>layer.id===selected);
 const dims=sizes[size];

 useEffect(()=>()=>{if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);},[]);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  canvas.width=dims.width;canvas.height=dims.height;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  ctx.fillStyle=background;ctx.fillRect(0,0,dims.width,dims.height);
  if(imageRef.current){const img=imageRef.current;const scale=Math.min(dims.width*.46/img.width,dims.height*.36/img.height);const w=img.width*scale,h=img.height*scale;ctx.drawImage(img,dims.width-w-dims.width*.07,dims.height*.19,w,h);}
  [...layers].reverse().forEach(layer=>{
   if(!layer.visible)return;
   if(layer.kind==="shape"){ctx.fillStyle=layer.color;ctx.fillRect(layer.x,layer.y,layer.width,layer.height);return;}
   ctx.fillStyle=layer.color;ctx.textBaseline="top";ctx.font=`700 ${layer.fontSize}px Arial, sans-serif`;
   const lines=layer.text.split("\n");lines.forEach((line,index)=>ctx.fillText(line,layer.x,layer.y+index*layer.fontSize*1.16,layer.width));
  });
  if(active&&active.visible){
   ctx.save();ctx.strokeStyle="#5278d6";ctx.lineWidth=Math.max(2,dims.width/540);ctx.setLineDash([10,7]);
   const h=active.kind==="text"?Math.max(active.height,active.text.split("\n").length*active.fontSize*1.16):active.height;
   ctx.strokeRect(active.x-5,active.y-5,active.width+10,h+10);ctx.restore();
  }
 },[size,background,layers,selected,imageName,active,dims.height,dims.width]);

 function updateActive(patch:Partial<Layer>){setLayers(current=>current.map(layer=>layer.id===selected?{...layer,...patch}:layer));}
 function applyTemplate(key:TemplateKey){const preset=templates[key];setTemplate(key);setSize(preset.size);setBackground(preset.background);setLayers(preset.layers.map(layer=>({...layer})));setSelected(2);nextId.current=5;clearImage();setNotice(`${preset.label} loaded. Customize the text, colours and positions.`);}
 function alignActive(axis:"horizontal"|"vertical",position:"start"|"center"|"end"){if(!active)return;const extent=axis==="horizontal"?dims.width:dims.height;const length=axis==="horizontal"?active.width:active.height;const value=position==="start"?24:position==="center"?(extent-length)/2:extent-length-24;updateActive(axis==="horizontal"?{x:Math.round(value)}:{y:Math.round(value)});setNotice(`Layer aligned ${position}.`);}
 function addText(){const id=nextId.current++;setLayers(current=>[...current,{id,name:"Text layer",kind:"text",text:"New text",x:90,y:Math.round(dims.height*.48),width:850,height:90,color:"#20251f",fontSize:64,visible:true}]);setSelected(id);setNotice("Text layer added. Edit its content and drag it into position.");}
 function addShape(){const id=nextId.current++;setLayers(current=>[...current,{id,name:"Rectangle",kind:"shape",text:"",x:100,y:Math.round(dims.height*.55),width:260,height:28,color:"#b49a62",fontSize:0,visible:true}]);setSelected(id);setNotice("Rectangle layer added. Drag it to reposition.");}
 function addImage(file?:File){if(!file)return;if(!file.type.startsWith("image/")){setNotice("Please choose an image file.");return;}if(file.size>20*1024*1024){setNotice("Choose an image under 20 MB for smooth editing.");return;}if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);const url=URL.createObjectURL(file);imageUrlRef.current=url;const img=new Image();img.onload=()=>{imageRef.current=img;setImageName(file.name);setNotice("Image added. It is placed on the right side of the canvas.");};img.onerror=()=>{URL.revokeObjectURL(url);setNotice("This image could not be opened.");};img.src=url;}
 function clearImage(){imageRef.current=null;if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);imageUrlRef.current="";setImageName("");setNotice("Image removed.");}
 function pointerDown(event:React.PointerEvent<HTMLCanvasElement>){
  const canvas=canvasRef.current;if(!canvas)return;const rect=canvas.getBoundingClientRect();const x=(event.clientX-rect.left)*dims.width/rect.width,y=(event.clientY-rect.top)*dims.height/rect.height;
  const hit=[...layers].reverse().find(layer=>layer.visible&&x>=layer.x-10&&x<=layer.x+layer.width+10&&y>=layer.y-10&&y<=layer.y+(layer.kind==="text"?Math.max(layer.height,layer.text.split("\n").length*layer.fontSize*1.16):layer.height)+10);
  if(hit){setSelected(hit.id);dragRef.current={id:hit.id,startX:x,startY:y,layerX:hit.x,layerY:hit.y};event.currentTarget.setPointerCapture(event.pointerId);}
 }
 function pointerMove(event:React.PointerEvent<HTMLCanvasElement>){const drag=dragRef.current;if(!drag)return;const canvas=canvasRef.current;if(!canvas)return;const rect=canvas.getBoundingClientRect();const x=(event.clientX-rect.left)*dims.width/rect.width,y=(event.clientY-rect.top)*dims.height/rect.height;setLayers(current=>current.map(layer=>layer.id===drag.id?{...layer,x:Math.max(0,Math.min(dims.width-layer.width,drag.layerX+x-drag.startX)),y:Math.max(0,Math.min(dims.height-layer.height,drag.layerY+y-drag.startY))}:layer));}
 function pointerUp(){dragRef.current=null;}
 function removeLayer(){setLayers(current=>current.filter(layer=>layer.id!==selected));setSelected(layers.find(layer=>layer.id!==selected)?.id??0);setNotice("Layer removed.");}
 function moveLayer(direction:-1|1){const index=layers.findIndex(layer=>layer.id===selected);const target=index+direction;if(index<0||target<0||target>=layers.length)return;setLayers(current=>{const copy=[...current];[copy[index],copy[target]]=[copy[target],copy[index]];return copy;});}
 async function saveProject(){
  try{
   let imageData:string|undefined;
   if(imageUrlRef.current){
    const blob=await (await fetch(imageUrlRef.current)).blob();
    if(blob.size>20*1024*1024){setNotice("The source image is too large to package in a project file.");return;}
    imageData=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>typeof reader.result==="string"?resolve(reader.result):reject(new Error("Image conversion failed"));reader.onerror=()=>reject(new Error("Image conversion failed"));reader.readAsDataURL(blob);});
   }
   const project={format:"creative-studio-design",version:1,savedAt:new Date().toISOString(),size,template,background,layers,image:imageData?{name:imageName,dataUrl:imageData}:null};
   const blob=new Blob([JSON.stringify(project)],{type:"application/json"});
   const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="creative-studio-project.cstudio";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
   setNotice("Project saved as a .cstudio file. Keep it somewhere safe to reopen later.");
  }catch{setNotice("Could not save this project. Try removing the image and saving again.");}
 }
 async function loadProject(file?:File){
  if(!file)return;
  if(file.size>28*1024*1024){setNotice("Project files must be 28 MB or smaller.");return;}
  try{
   const parsed:unknown=JSON.parse(await file.text());
   if(!parsed||typeof parsed!=="object")throw new Error("Invalid project");
   const p=parsed as Record<string,unknown>;
   if(p.format!=="creative-studio-design"||p.version!==1)throw new Error("Unsupported project version");
   if(!(p.size==="square"||p.size==="story"||p.size==="landscape"))throw new Error("Invalid canvas size");
   if(!(p.template==="editorial"||p.template==="story"||p.template==="thumbnail"))throw new Error("Invalid template");
   if(typeof p.background!=="string"||!/^#[0-9a-fA-F]{6}$/.test(p.background))throw new Error("Invalid background");
   if(!Array.isArray(p.layers)||p.layers.length<1||p.layers.length>100)throw new Error("Invalid layers");
   const ids=new Set<number>();
   const restored:Layer[]=p.layers.map((raw)=>{if(!raw||typeof raw!=="object")throw new Error("Invalid layer");const l=raw as Record<string,unknown>;
    if(!Number.isSafeInteger(l.id)||Number(l.id)<1||ids.has(Number(l.id)))throw new Error("Invalid layer ID");ids.add(Number(l.id));
    if(!(l.kind==="text"||l.kind==="shape")||typeof l.name!=="string"||l.name.length>100||typeof l.text!=="string"||l.text.length>5000)throw new Error("Invalid layer content");
    for(const k of ["x","y","width","height","fontSize"]){if(typeof l[k]!=="number"||!Number.isFinite(l[k])||Number(l[k])<0||Number(l[k])>10000)throw new Error("Invalid layer dimensions");}
    if(typeof l.color!=="string"||!/^#[0-9a-fA-F]{6}$/.test(l.color)||typeof l.visible!=="boolean")throw new Error("Invalid layer style");
    return {id:Number(l.id),name:l.name,kind:l.kind,text:l.text,x:Number(l.x),y:Number(l.y),width:Number(l.width),height:Number(l.height),color:l.color,fontSize:Number(l.fontSize),visible:l.visible};
   });
   let restoredImage:HTMLImageElement|null=null;let restoredImageName="";
   if(p.image!==null&&p.image!==undefined){
    if(typeof p.image!=="object")throw new Error("Invalid image");const im=p.image as Record<string,unknown>;
    if(typeof im.name!=="string"||im.name.length>255||typeof im.dataUrl!=="string"||im.dataUrl.length>27*1024*1024||!/^data:image\/(png|jpeg|webp|gif);base64,/.test(im.dataUrl))throw new Error("Invalid embedded image");
    restoredImage=await new Promise<HTMLImageElement>((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Image could not be decoded"));img.src=im.dataUrl as string;});
    restoredImageName=im.name;
   }
   if(imageUrlRef.current)URL.revokeObjectURL(imageUrlRef.current);imageUrlRef.current="";
   imageRef.current=restoredImage;setImageName(restoredImageName);
   setSize(p.size);setTemplate(p.template);setBackground(p.background);setLayers(restored);setSelected(restored[0].id);nextId.current=Math.max(...restored.map(layer=>layer.id))+1;
   setNotice("Project opened successfully. Your original project file remains unchanged.");
  }catch{setNotice("Could not open this project. Check that it is a valid Creative Studio .cstudio file.");}
  finally{if(projectInputRef.current)projectInputRef.current.value="";}
 }
 function exportPng(){const output=document.createElement("canvas");output.width=dims.width;output.height=dims.height;const ctx=output.getContext("2d");if(!ctx){setNotice("Could not prepare the PNG export.");return;}ctx.fillStyle=background;ctx.fillRect(0,0,dims.width,dims.height);if(imageRef.current){const img=imageRef.current;const scale=Math.min(dims.width*.46/img.width,dims.height*.36/img.height);const w=img.width*scale,h=img.height*scale;ctx.drawImage(img,dims.width-w-dims.width*.07,dims.height*.19,w,h);} [...layers].reverse().forEach(layer=>{if(!layer.visible)return;if(layer.kind==="shape"){ctx.fillStyle=layer.color;ctx.fillRect(layer.x,layer.y,layer.width,layer.height);}else{ctx.fillStyle=layer.color;ctx.textBaseline="top";ctx.font=`700 ${layer.fontSize}px Arial, sans-serif`;layer.text.split("\n").forEach((line,index)=>ctx.fillText(line,layer.x,layer.y+index*layer.fontSize*1.16,layer.width));}});output.toBlob(blob=>{if(!blob){setNotice("Could not export this design.");return;}const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=`creative-studio-${size}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);setNotice("PNG exported without editor selection outlines.");},"image/png");}
 return <main className="workspace">
  <header className="workspace-header"><Link href="/" className="back-link"><ArrowLeft size={16}/> Studio</Link><b>CREATIVE <span>STUDIO</span></b><span className="workspace-title">GRAPHIC DESIGN</span></header>
  <section className="workspace-content">
   <div className="workspace-heading"><div className="eyebrow">DESIGN WORKSPACE / 05</div><h1>Design your next idea.</h1><p>Create posters, social graphics and thumbnails with movable text and shape layers. Everything is rendered locally in this browser.</p></div>
   <div className="design-studio-layout design-layer-layout">
    <aside className="trim-panel design-controls">
     <label className="quality-select">START WITH A TEMPLATE<select value={template} onChange={e=>applyTemplate(e.target.value as TemplateKey)}>{Object.entries(templates).map(([key,value])=><option key={key} value={key}>{value.label}</option>)}</select></label>
     <label className="quality-select">CANVAS SIZE<select value={size} onChange={e=>setSize(e.target.value as SizeKey)}>{Object.entries(sizes).map(([key,value])=><option key={key} value={key}>{value.label}</option>)}</select></label>
     <label className="quality-select">BACKGROUND<input type="color" value={background} onChange={e=>setBackground(e.target.value)}/></label>
     <div className="design-add-row"><button className="light-action" onClick={saveProject}><Save size={14}/> Save project</button><button className="light-action" onClick={()=>projectInputRef.current?.click()}><FolderOpen size={14}/> Open project</button><input ref={projectInputRef} type="file" accept=".cstudio,application/json" hidden onChange={e=>loadProject(e.target.files?.[0])}/></div>
     <div className="design-add-row"><button className="light-action" onClick={addText}><Type size={14}/> Add text</button><button className="light-action" onClick={addShape}><Plus size={14}/> Add shape</button></div>
     <label className="small-upload"><ImagePlus size={15}/> Add image<input type="file" accept="image/*" onChange={e=>addImage(e.target.files?.[0])}/></label>
     {imageName&&<button className="light-action" onClick={clearImage}><Trash2 size={14}/> Remove image</button>}
     <div className="layer-list"><div className="layer-list-heading"><Layers size={15}/> LAYERS <span>{layers.length}</span></div>
      {layers.map(layer=><button key={layer.id} className={`layer-item ${selected===layer.id?"selected":""}`} onClick={()=>setSelected(layer.id)}><span>{layer.kind==="text"?<Type size={14}/>:<Square size={14}/>} {layer.name}</span><span>{layer.visible?"Visible":"Hidden"}</span></button>)}
     </div>
     {active&&<div className="layer-properties"><b>SELECTED LAYER</b>
      <label className="quality-select">NAME<input value={active.name} onChange={e=>updateActive({name:e.target.value})}/></label>
      {active.kind==="text"&&<><label className="quality-select">TEXT<textarea value={active.text} onChange={e=>updateActive({text:e.target.value})} rows={3}/></label><label className="quality-select">FONT SIZE · {active.fontSize}px<input type="range" min="16" max="180" value={active.fontSize} onChange={e=>updateActive({fontSize:Number(e.target.value)})}/></label></>}
      <label className="quality-select">COLOUR<input type="color" value={active.color} onChange={e=>updateActive({color:e.target.value})}/></label>
      {active.kind==="shape"&&<><label className="quality-select">WIDTH · {active.width}px<input type="range" min="20" max={dims.width} value={active.width} onChange={e=>updateActive({width:Number(e.target.value)})}/></label><label className="quality-select">HEIGHT · {active.height}px<input type="range" min="4" max={Math.min(500,dims.height)} value={active.height} onChange={e=>updateActive({height:Number(e.target.value)})}/></label></>}
      <div className="layer-align-tools"><b>ALIGN SELECTED LAYER</b><div className="design-add-row"><button className="light-action" onClick={()=>alignActive("horizontal","start")}>Left</button><button className="light-action" onClick={()=>alignActive("horizontal","center")}>Center</button><button className="light-action" onClick={()=>alignActive("horizontal","end")}>Right</button></div><div className="design-add-row"><button className="light-action" onClick={()=>alignActive("vertical","start")}>Top</button><button className="light-action" onClick={()=>alignActive("vertical","center")}>Middle</button><button className="light-action" onClick={()=>alignActive("vertical","end")}>Bottom</button></div></div>
      <div className="design-add-row"><button className="light-action" onClick={()=>moveLayer(-1)} title="Move layer backward"><ChevronDown size={14}/> Back</button><button className="light-action" onClick={()=>moveLayer(1)} title="Move layer forward"><ChevronUp size={14}/> Forward</button></div>
      <button className="light-action" onClick={()=>updateActive({visible:!active.visible})}>{active.visible?"Hide layer":"Show layer"}</button><button className="light-action" onClick={removeLayer}><Trash2 size={14}/> Delete layer</button>
     </div>}
     <button className="dark-action" onClick={exportPng}><Download size={15}/> Export PNG</button>
    </aside>
    <div className="design-canvas-wrap"><div className="design-canvas-inner"><canvas ref={canvasRef} aria-label="Design preview. Select and drag a layer to move it." onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}/></div><p>{dims.width} × {dims.height} px · Drag layers to reposition · PNG export</p></div>
   </div>
   <p role="status" className="status-message">{notice}</p>
   <aside className="privacy-note"><Square size={17}/><div><b>Local design workspace</b><p>Movable text and rectangle layers, layer ordering, visibility, colour controls, image placement and PNG export are available. Save and reopen a versioned .cstudio project file locally, including its embedded image. Three starter templates and layer alignment controls are available. Resizing handles, multi-page documents and SVG/PDF export are still to come.</p></div></aside>
  </section>
  <footer className="workspace-foot">LOCAL-FIRST WORKSPACE · YOUR MEDIA STAYS IN THIS BROWSER</footer>
 </main>;
}
