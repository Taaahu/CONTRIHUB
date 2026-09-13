import Link from "next/link";
import { Icon } from "./Icon";

export function IssueCard({issue}:{issue:any}) {
 return <Link href={`/issues/${issue.id}`} className="issue-row">
   <div className="issue-org-icon">{issue.org.slice(0,1)}</div>
   <div className="issue-main">
     <div className="issue-org">{issue.org}</div>
     <h3>{issue.title}</h3>
     <p>{issue.desc}</p>
     <div className="chips">
       <span className="chip">{issue.tech}</span><span className={`chip ${issue.type==="Bug"?"danger":""}`}>{issue.type}</span><span className="chip">{issue.diff}</span>
     </div>
   </div>
   <div className="issue-meta"><span>{issue.age}</span><span><Icon name="message" size={13}/> {issue.comments}</span><Icon name="right" size={16}/></div>
 </Link>
}
