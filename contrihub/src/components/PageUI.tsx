import { Icon } from "./Icon";

export function PageHead({eyebrow,title,description,children}:{eyebrow?:string,title:string,description?:string,children?:React.ReactNode}) {
 return <div className="page-head"><div>{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description&&<p>{description}</p>}</div>{children&&<div className="toolbar">{children}</div>}</div>
}
export function Stats({items}:{items:{value:string,label:string,delta?:string}[]}) {
 return <div className="stats-grid">{items.map(x=><div className="stat" key={x.label}><b>{x.value}</b><span>{x.label}</span>{x.delta&&<span className="delta">↑ {x.delta}</span>}</div>)}</div>
}
export function EmptyState({title,description,icon="sparkles"}:{title:string,description:string,icon?:string}) {
 return <div style={{padding:"55px 20px",textAlign:"center",color:"#7f8da5"}}><Icon name={icon} size={30}/><h3 style={{color:"#dbe5f6",fontSize:13}}>{title}</h3><p style={{fontSize:9}}>{description}</p></div>
}
