import Link from "next/link";
import { notFound } from "next/navigation";
import { orgs, issues } from "@/lib/data";
import { Icon } from "@/components/Icon";
import { IssueCard } from "@/components/IssueCard";
export default async function OrgDetail({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const org=orgs.find(x=>x.name.toLowerCase().replaceAll(" ","-")===slug); if(!org) return notFound();
 const orgIssues=issues.filter(x=>x.org===org.name);
 return <><Link href="/organizations" className="btn"><Icon name="left" size={14}/> Back to organizations</Link>
 <div className="profile-hero" style={{marginTop:12}}><div className={`big-avatar ${org.color}`}>{org.short}</div><div><div className="eyebrow">{org.category}</div><h2>{org.name}</h2><p>{org.description} · {org.contributors} contributors</p><div className="chips">{org.tech.map(t=><span className="chip" key={t}>{t}</span>)}</div></div><div className="profile-stats"><div><b>{org.issues}</b><span>Open issues</span></div><div><b>{org.contributors}</b><span>Contributors</span></div><div><b>96%</b><span>Health</span></div></div></div>
 <div className="section" style={{marginTop:14}}><div className="section-head"><h2>Open issues</h2><Link href="/issues">View all →</Link></div><div className="full-list" style={{padding:8}}>{orgIssues.length?orgIssues.map(i=><IssueCard issue={i} key={i.id}/>):<p style={{padding:20}}>No issues in demo dataset.</p>}</div></div></>
}
