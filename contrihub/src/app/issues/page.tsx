"use client";
import { useMemo, useState } from "react";
import { PageHead } from "@/components/PageUI";
import { IssueCard } from "@/components/IssueCard";
import { issues } from "@/lib/data";
export default function Issues(){
 const [tech,setTech]=useState("All"); const [diff,setDiff]=useState("All"); const [q,setQ]=useState("");
 const filtered=useMemo(()=>issues.filter(i=>(tech==="All"||i.tech===tech)&&(diff==="All"||i.diff===diff)&&(!q||`${i.title} ${i.org}`.toLowerCase().includes(q.toLowerCase()))),[tech,diff,q]);
 return <><PageHead eyebrow="Issues" title="Find your next contribution" description="Filter real open-source work by stack, difficulty, and issue type."><input className="select" style={{margin:0,width:220}} placeholder="Search issues..." value={q} onChange={e=>setQ(e.target.value)}/><select className="select" style={{margin:0}} value={tech} onChange={e=>setTech(e.target.value)}><option>All</option><option>Python</option><option>JavaScript</option><option>TypeScript</option></select><select className="select" style={{margin:0}} value={diff} onChange={e=>setDiff(e.target.value)}><option>All</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></PageHead><div className="section"><div className="section-head"><h2>{filtered.length} matching issues</h2><span className="muted" style={{fontSize:9}}>Updated moments ago</span></div><div className="full-list" style={{padding:8}}>{filtered.map(i=><IssueCard issue={i} key={i.id}/>)}</div></div></>
}
