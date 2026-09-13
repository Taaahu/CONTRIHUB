"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { useState } from "react";

const nav = [
  ["Home","/dashboard","home"],["Open Source","/organizations","code"],["Challenges","/challenges","trophy"],
  ["Workspace","/workspace","monitor"],["My Contributions","/contributions","users"],["Learning","/learning","book"],
  ["Community","/community","heart"],["Leaderboard","/leaderboard","award"],["Settings","/settings","settings"]
];

export function AppShell({children}:{children:React.ReactNode}) {
  const pathname = usePathname();
  const [mobileOpen,setMobileOpen] = useState(false);
  const [search,setSearch] = useState("");
  return (
    <div className="app">
      <aside className={`sidebar ${mobileOpen?"open":""}`}>
        <div className="brand">
          <div className="brand-mark"><Icon name="cloud" size={23}/></div>
          <div><strong>ContriHub</strong><span>Code · Contribute · Grow</span></div>
        </div>
        <nav className="nav">
          {nav.map(([label,href,icon])=>{
            const active = pathname===href || (href!=="/dashboard" && pathname.startsWith(href));
            return <Link key={href} href={href} className={`nav-item ${active?"active":""}`} onClick={()=>setMobileOpen(false)}>
              <Icon name={icon}/><span>{label}</span>
            </Link>
          })}
        </nav>
        <div className="sidebar-cta">
          <div className="mini-icon"><Icon name="rocket" size={17}/></div>
          <h4>Ready to make an impact?</h4>
          <p>Contribute to real-world projects, build your skills, and grow your portfolio.</p>
          <Link href="/organizations" className="btn primary small">Explore Projects <Icon name="right" size={14}/></Link>
        </div>
        <div className="sidebar-foot">
          <span className="terminal-mini"><Icon name="terminal" size={16}/></span>
          <span>Powered by<br/><b>GitHub · Gitpod · VS Code</b></span>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)}><Icon name="menu"/></button>
          <div className="global-search">
            <Icon name="search" size={19}/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search organizations, issues, technologies..." />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <div className="storage"><span>● 0 MB</span><b>Zero local storage</b></div>
            <button className="icon-btn notification"><Icon name="bell" size={18}/><i/></button>
            <div className="profile">
              <div className="avatar">TC</div>
              <div className="profile-copy"><b>Tanishaa Chiraniya</b><span>Contributor</span></div>
              <Icon name="down" size={14}/>
            </div>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
