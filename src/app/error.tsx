"use client";

import Link from "next/link";
import { useEffect } from "react";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("Creative Studio route error:", error); }, [error]);
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"radial-gradient(ellipse at top,#29203f,#0b0e17 65%)",color:"#f7f4ff"}}>
      <section style={{width:"min(100%,520px)",padding:32,border:"1px solid #ffffff22",borderRadius:22,background:"#151a29",boxShadow:"0 24px 80px #0007"}}>
        <div style={{width:48,height:48,display:"grid",placeItems:"center",borderRadius:15,background:"#38245b",color:"#d0aaff"}}><AlertTriangle size={24}/></div>
        <p style={{margin:"22px 0 8px",fontSize:11,fontWeight:800,letterSpacing:2,color:"#c49aff"}}>CREATIVE STUDIO</p>
        <h1 style={{fontSize:28,lineHeight:1.2,margin:"0 0 12px"}}>This workspace hit a problem.</h1>
        <p style={{color:"#b9b5c5",fontSize:14,lineHeight:1.7,margin:"0 0 22px"}}>Your browser may be low on memory, or this action may not have completed. Your original media file has not been uploaded to our servers.</p>
        {error.digest && <p style={{fontSize:11,color:"#8f8a9e",marginBottom:18}}>Reference: {error.digest}</p>}
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <button onClick={() => reset()} style={{display:"inline-flex",alignItems:"center",gap:8,border:0,borderRadius:10,padding:"12px 16px",background:"linear-gradient(100deg,#9b5cff,#6535c4)",color:"white",fontWeight:700,cursor:"pointer"}}><RefreshCw size={16}/> Try again</button>
          <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,border:"1px solid #ffffff2b",borderRadius:10,padding:"12px 16px",color:"#eee8fb",textDecoration:"none"}}><Home size={16}/> Back to studio</Link>
        </div>
      </section>
    </main>
  );
}
