import Link from "next/link";
import { PageHead } from "@/components/PageUI";
import { OrgCard } from "@/components/OrgCard";
import { orgs } from "@/lib/data";
export default function Organizations(){return <><PageHead eyebrow="Explore" title="Open Source Organizations" description="Discover pre-configured projects and start contributing in seconds."><button className="btn">Trending</button><button className="btn">Most Active</button></PageHead><div className="cards-grid">{orgs.map(o=><div className="section" key={o.name}><OrgCard org={o}/><div style={{padding:"0 11px 11px"}}><Link className="btn primary small" href={`/organizations/${o.name.toLowerCase().replaceAll(" ","-")}`}>Explore organization</Link></div></div>)}</div></>}
