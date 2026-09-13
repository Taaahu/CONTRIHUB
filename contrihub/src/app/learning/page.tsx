import { PageHead } from "@/components/PageUI";
import { learning } from "@/lib/data";
import { Icon } from "@/components/Icon";
export default function Learning(){return <><PageHead eyebrow="Learn" title="Learning Hub" description="Everything you need to become a confident open-source contributor."/><div className="learning-grid">{learning.map(l=><div className="learn-card" key={l.title}><div className="learn-icon"><Icon name={l.icon}/></div><span className="chip" style={{display:"inline-block",marginTop:11}}>{l.type} · {l.time}</span><h3>{l.title}</h3><p>Practical guidance with examples, checklists, and contributor-ready exercises.</p><button className="btn">Open lesson <Icon name="right" size={12}/></button></div>)}</div></>}
