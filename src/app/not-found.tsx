import Link from "next/link";
import { ArrowLeft, Clapperboard } from "lucide-react";

export default function NotFound() {
  return (
    <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,background:"radial-gradient(ellipse at top,#29203f,#0b0e17 65%)",color:"#f7f4ff"}}>
      <section style={{width:"min(100%,500px)",textAlign:"center",padding:36,border:"1px solid #ffffff22",borderRadius:22,background:"#151a29"}}>
        <div style={{margin:"0 auto 18px",width:58,height:58,display:"grid",placeItems:"center",borderRadius:17,background:"#38245b",color:"#d0aaff"}}><Clapperboard size={28}/></div>
        <p style={{fontSize:11,fontWeight:800,letterSpacing:2,color:"#c49aff"}}>404 · CREATIVE STUDIO</p>
        <h1 style={{fontSize:34,margin:"12px 0"}}>We can’t find that page.</h1>
        <p style={{color:"#b9b5c5",fontSize:14,lineHeight:1.7,marginBottom:24}}>The link may be outdated or the page may have moved. Your other studios are still available from the home page.</p>
        <Link href="/" style={{display:"inline-flex",alignItems:"center",gap:8,borderRadius:10,padding:"12px 18px",background:"linear-gradient(100deg,#9b5cff,#6535c4)",color:"white",fontWeight:700,textDecoration:"none"}}><ArrowLeft size={16}/> Return to Creative Studio</Link>
      </section>
    </main>
  );
}
