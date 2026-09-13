import Link from "next/link";
import { notFound } from "next/navigation";
import { issues } from "@/lib/data";
import { Icon } from "@/components/Icon";
export default async function IssueDetail({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const issue=issues.find(x=>String(x.id)===id); if(!issue)return notFound();
 return <><Link href="/issues" className="btn"><Icon name="left" size={14}/> Back to issues</Link>
 <div className="two-col" style={{marginTop:12}}>
  <div className="section" style={{padding:18}}><div className="eyebrow">{issue.org} · Issue #{issue.id}</div><h1 style={{fontSize:23,margin:"7px 0"}}>{issue.title}</h1><div className="chips">{issue.labels.map(l=><span className="chip" key={l}>{l}</span>)}<span className="chip">{issue.tech}</span><span className="chip">{issue.diff}</span></div><p style={{fontSize:10,lineHeight:1.7,color:"#8998af",marginTop:20}}>{issue.desc}</p>
  <div style={{borderTop:"1px solid #1a2a41",marginTop:20,paddingTop:15}}><h3 style={{fontSize:11}}>What you'll need</h3><ul style={{fontSize:9,color:"#7e8da5",lineHeight:2}}><li>Understand the existing implementation</li><li>Run the repository test suite</li><li>Add or update regression tests</li><li>Keep the change focused and reviewable</li></ul></div></div>
  <div className="right-stack"><div className="section"><div className="section-head"><h2>AI Contributor Copilot</h2><Icon name="sparkles" size={15}/></div><div style={{padding:15}}><p style={{fontSize:9,color:"#8291a8",lineHeight:1.6}}>Get a guided explanation of the issue, likely files, investigation path, and test strategy — without losing the learning experience.</p><button className="btn primary" style={{width:"100%"}}><Icon name="bot" size={14}/> Explain this issue</button><button className="btn" style={{width:"100%",marginTop:7}}>Find relevant code</button></div></div>
  <div className="section"><div className="section-head"><h2>Ready to contribute?</h2></div><div className="launch"><div className="launch-title">Environment</div><h3>Python · Intermediate</h3><div style={{fontSize:8,color:"#44d6a5"}}>● Pre-configured</div><Link href={`/workspace?issue=${issue.id}`} className="btn primary">Launch Workspace <Icon name="right" size={13}/></Link><p style={{fontSize:8,color:"#71829a"}}>No local installation. No repository stored on your machine.</p></div></div></div>
 </div></>
}
