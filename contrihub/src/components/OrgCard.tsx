import Link from "next/link";
import { Icon } from "./Icon";
import type { Org } from "@/lib/data";

export function OrgCard({org}:{org:Org}) {
 return <Link href={`/organizations/${org.name.toLowerCase().replaceAll(" ","-")}`} className="org-card">
   <div className={`org-logo ${org.color}`}>{org.short}</div>
   <div className="org-title"><div><b>{org.name}</b><span>{org.description}</span></div><Icon name="right" size={16}/></div>
   <div className="chips">{org.tech.map(t=><span className="chip" key={t}>{t}</span>)}</div>
   <div className="org-bottom"><span><i className="status-dot"/> {org.issues} open issues</span><span>{org.contributors} contributors</span></div>
 </Link>
}
