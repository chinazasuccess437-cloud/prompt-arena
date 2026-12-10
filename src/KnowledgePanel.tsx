import { useMemo, useState } from "react";
type KnowledgeDoc = { path: string; title: string; body: string };
const modules = import.meta.glob("../docs/kb/*.md", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const documents: KnowledgeDoc[] = Object.entries(modules).map(([path, body]) => ({ path, title: body.match(/^#\s+(.+)$/m)?.[1] ?? path.split("/").pop() ?? "Knowledge", body }));
const stop = new Set(["about","after","also","and","are","can","does","for","from","how","into","its","not","our","that","the","their","then","this","what","when","where","which","with","you"]);
function terms(value: string) { return value.toLowerCase().match(/[a-z0-9_-]{2,}/g)?.filter(t => !stop.has(t)) ?? []; }
function excerpt(body: string, q: string[]) { const lines=body.split("\n"); const i=lines.findIndex(line=>q.some(term=>line.toLowerCase().includes(term))); return lines.slice(Math.max(0,i<0?0:i-2),Math.max(0,i<0?0:i-2)+9).join("\n").trim().slice(0,950); }
export default function KnowledgePanel() {
 const [open,setOpen]=useState(false),[query,setQuery]=useState("");
 const q=terms(query);
 const results=useMemo(()=>{const t=terms(query);return documents.map(doc=>({...doc,score:t.reduce((n,term)=>n+Math.max(0,(doc.title+" "+doc.body).toLowerCase().split(term).length-1),0)})).filter(d=>!t.length||d.score>0).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title)).slice(0,4)},[query]);
 return <>
  <button type="button" onClick={()=>setOpen(v=>!v)} aria-expanded={open} style={{position:"fixed",right:20,bottom:20,zIndex:1000,border:0,borderRadius:999,padding:"12px 17px",background:"#172b4d",color:"#fff",fontWeight:700,boxShadow:"0 5px 22px #0003",cursor:"pointer"}}>{open?"Close knowledge":"Knowledge base"}</button>
  {open&&<section aria-label="Project knowledge search" style={{position:"fixed",right:16,bottom:76,zIndex:999,width:"min(460px, calc(100vw - 32px))",maxHeight:"68vh",overflow:"auto",background:"#fff",color:"#172033",border:"1px solid #d7deea",borderRadius:16,boxShadow:"0 12px 40px #0003",padding:16}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:10}}><div><strong style={{fontSize:16}}>Project knowledge</strong><div style={{fontSize:12,color:"#64748b"}}>Local reference search · no external AI call</div></div><button type="button" onClick={()=>setOpen(false)} aria-label="Close" style={{border:0,background:"transparent",fontSize:20,cursor:"pointer",color:"#334155"}}>×</button></div>
   <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a concept or method…" aria-label="Search knowledge" style={{width:"100%",boxSizing:"border-box",padding:"11px 12px",border:"1px solid #cbd5e1",borderRadius:9,marginBottom:12,fontSize:14}}/>
   {results.length?results.map(doc=><article key={doc.path} style={{borderTop:"1px solid #e2e8f0",padding:"11px 0"}}><strong style={{fontSize:14}}>{doc.title}</strong><div style={{fontSize:11,color:"#64748b",margin:"3px 0 7px"}}>{doc.path.replace("../","")}</div><pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontFamily:"inherit",fontSize:12,lineHeight:1.5,color:"#334155",margin:0}}>{excerpt(doc.body,q)}</pre></article>):<p style={{fontSize:13,color:"#64748b"}}>No matching knowledge document found. Try a broader term.</p>}
   <div style={{fontSize:11,color:"#64748b",borderTop:"1px solid #e2e8f0",paddingTop:9}}>Reference material explains methods; live calculations and application behavior remain separate.</div>
  </section>}
 </>;
}
