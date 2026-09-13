"use client";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { OrgCard } from "@/components/OrgCard";
import { IssueCard } from "@/components/IssueCard";
import { orgs, issues, activity } from "@/lib/data";
import { Stats } from "@/components/PageUI";

export default function Dashboard(){
 return <div className="dashboard-grid">
  <div className="left-stack">
   <section className="hero">
    <div className="eyebrow">Developer contribution engine</div>
    <h1>Your Gateway to<br/><span>Open Source Contributions</span></h1>
    <p>Find real issues. Launch a ready-to-code workspace. Make an impact — without the setup hassle.</p>
    <div className="hero-actions"><Link className="btn primary" href="/issues">Explore Issues <Icon name="right" size={14}/></Link><Link className="btn" href="/workspace">Launch Workspace</Link></div>
    <div className="hero-steps">
      <div className="step"><div className="step-icon"><Icon name="github"/></div><span><b>Pre-configured</b>Open Source Orgs</span></div>
      <div className="step"><div className="step-icon"><Icon name="filter"/></div><span><b>Filter by Tech Stack</b>& Difficulty</span></div>
      <div className="step"><div className="step-icon"><Icon name="rocket"/></div><span><b>Launch in Browser</b>(0MB local overhead)</span></div>
      <div className="step"><div className="step-icon"><Icon name="award"/></div><span><b>Build Your</b>Portfolio</span></div>
    </div>
    <div className="hero-code"><span className="comment">// workspace ready</span><br/><span className="purple">const</span> repo = <span className="str">"oppia"</span>;<br/><span className="purple">await</span> workspace.launch();<br/><span className="green">✓ dependencies</span><br/><span className="green">✓ tests configured</span><br/><span className="blue">→ ready to code</span></div>
   </section>

   <section className="section"><div className="section-head"><h2>Featured Open Source Organizations</h2><Link href="/organizations">View All <Icon name="right" size={12}/></Link></div><div className="orgs">{orgs.map(o=><OrgCard key={o.name} org={o}/>)}</div></section>

   <section className="section">
    <div className="issues-layout">
      <div className="filters">
       <div className="filter-label">Organization <span className="clear">Clear All</span></div><select className="select"><option>All Organizations</option>{orgs.map(o=><option key={o.name}>{o.name}</option>)}</select>
       <div className="filter-label">Tech Stack</div>
       <div className="check-list">{["Python (32)","JavaScript (28)","C++ (18)","TypeScript (12)","Java (9)","Go (6)"].map((x,i)=><label className="check" key={x}><input type="checkbox" defaultChecked={i===0}/>{x}</label>)}</div>
       <div className="filter-label">Difficulty Level</div><div className="difficulty"><button>Beginner</button><button className="active">Intermediate</button><button>Advanced</button></div>
       <div className="filter-label">Issue Type</div><div className="check-list">{["Bug","Feature","Documentation","Good First Issue"].map((x,i)=><label className="check" key={x}><input type="checkbox" defaultChecked={i===0}/>{x}</label>)}</div>
      </div>
      <div><div className="issue-list-head"><b>Open Issues (48)</b><select className="sort"><option>Sort by: Most Recent</option><option>Most Comments</option><option>Difficulty</option></select></div>{issues.slice(0,5).map(i=><IssueCard issue={i} key={i.id}/>)}</div>
    </div>
   </section>
   <div className="bottom-grid">
    <div className="info-card"><div className="info-icon"><Icon name="book"/></div><div><h3>Learn & Grow</h3><p>Guides, tutorials and resources to level up your skills.</p><Link className="btn" href="/learning">View Learning Hub →</Link></div></div>
    <div className="info-card"><div className="info-icon"><Icon name="trophy"/></div><div><h3>Upcoming Challenges</h3><p>Join community challenges and earn rewards.</p><Link className="btn" href="/challenges">View Challenges →</Link></div></div>
    <div className="quote">“Open source is not just about code, it’s about people.”<b>— Linus Torvalds</b></div>
   </div>
  </div>
  <aside className="right-stack">
   <section className="section"><div className="section-head"><h2>Your Contribution Stats</h2><Link href="/contributions">View Details →</Link></div><Stats items={[{value:"12",label:"Total Contributions",delta:"3 this week"},{value:"5",label:"Issues Fixed",delta:"2 this week"},{value:"3",label:"PRs Merged",delta:"1 this week"},{value:"2",label:"Organizations",delta:"1 new"}]}/></section>
   <section className="section"><div className="section-head"><h2>Your Activity</h2></div><div className="activity">{activity.map(([a,t,ic])=><div className="activity-row" key={a}><div className="activity-icon"><Icon name={ic}/></div><div className="activity-copy"><b>{a}</b><span>{t}</span></div></div>)}</div></section>
   <section className="section"><div className="section-head"><h2>Launch Your Workspace</h2><span className="chip">Beta</span></div><div className="launch"><div className="launch-title">Selected Issue</div><h3>Oppia #1234 — Fix broken link in lesson editor</h3><div className="chips"><span className="chip">Python</span><span className="chip">Intermediate</span></div><Link href="/workspace" className="btn primary">Launch in Browser</Link><Link href="/workspace" className="btn">Preview Environment</Link><div style={{marginTop:9,fontSize:8,color:"#42d5a5"}}>● 0MB Local Storage</div></div></section>
   <section className="quote">Connect with fellow contributors, get help, and share your journey.<div className="chips"><span className="chip">Discord</span><span className="chip">GitHub</span><span className="chip">LinkedIn</span></div></section>
  </aside>
 </div>
}
