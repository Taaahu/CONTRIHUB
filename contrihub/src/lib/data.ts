export type Org = {
  name: string; short: string; description: string; color: string;
  tech: string[]; issues: number; contributors: string; category: string;
};

export const orgs: Org[] = [
  {name:"Oppia", short:"OP", description:"Education & Learning", color:"mint", tech:["Python","JavaScript"], issues:12, contributors:"1.8k", category:"Education"},
  {name:"ML4Sci", short:"ML", description:"AI for Science", color:"blue", tech:["Python","C++","Jupyter"], issues:8, contributors:"640", category:"AI / Science"},
  {name:"CircuitVerse", short:"CV", description:"Education & Electronics", color:"cyan", tech:["JavaScript","HTML","CSS"], issues:6, contributors:"910", category:"Education"},
  {name:"AsyncAPI", short:"A", description:"API Standards", color:"sky", tech:["TypeScript","JavaScript","Go"], issues:19, contributors:"2.1k", category:"Developer Tools"},
  {name:"CERN HSF", short:"CH", description:"High Energy Physics", color:"violet", tech:["Python","C++","Bash"], issues:15, contributors:"480", category:"Science"},
];

export const issues = [
  {id:1234, org:"Oppia", title:"Fix broken link in lesson editor", desc:"The link in the lesson editor is broken and leads to a 404 error.", tech:"Python", type:"Bug", diff:"Intermediate", comments:3, age:"2 days ago", labels:["good first issue","frontend"]},
  {id:811, org:"ML4Sci", title:"Add support for additional file formats in data loader", desc:"Add support for .parquet and .h5 files to the data loader.", tech:"Python", type:"Feature", diff:"Intermediate", comments:5, age:"3 days ago", labels:["enhancement","data"]},
  {id:932, org:"CircuitVerse", title:"Improve circuit simulation accuracy", desc:"The current simulator has minor inaccuracies in voltage calculation.", tech:"JavaScript", type:"Bug", diff:"Advanced", comments:7, age:"4 days ago", labels:["bug","simulation"]},
  {id:147, org:"AsyncAPI", title:"Update documentation for Kafka bindings", desc:"The Kafka bindings section is outdated and needs updated examples.", tech:"TypeScript", type:"Documentation", diff:"Intermediate", comments:2, age:"5 days ago", labels:["docs","kafka"]},
  {id:621, org:"CERN HSF", title:"Optimize data processing pipeline", desc:"Optimize the processing pipeline for large datasets.", tech:"Python", type:"Performance", diff:"Advanced", comments:4, age:"6 days ago", labels:["performance","python"]},
  {id:319, org:"Oppia", title:"Improve keyboard navigation in editor", desc:"Add keyboard shortcuts and focus states for editor controls.", tech:"JavaScript", type:"Accessibility", diff:"Beginner", comments:6, age:"1 week ago", labels:["accessibility","good first issue"]},
];

export const activity = [
  ["Fixed issue in Oppia","2 hours ago","check"],
  ["Merged PR in ML4Sci","5 hours ago","git"],
  ["Commented on AsyncAPI issue","1 day ago","chat"],
  ["Started workspace for CircuitVerse","1 day ago","terminal"],
];

export const challenges = [
  {title:"Your First Good Issue", difficulty:"Beginner", xp:250, time:"30 min", desc:"Pick a beginner-friendly issue and prepare your first contribution."},
  {title:"Debug the Data Loader", difficulty:"Intermediate", xp:500, time:"60 min", desc:"Trace a failing test and patch a Python data-loading bug."},
  {title:"Performance Detective", difficulty:"Advanced", xp:900, time:"90 min", desc:"Find a slow path and improve runtime without breaking tests."},
  {title:"Docs That Ship", difficulty:"Beginner", xp:200, time:"25 min", desc:"Turn an outdated API section into clear, runnable documentation."},
];

export const learning = [
  {title:"Git & GitHub Workflow", type:"Guide", time:"18 min", icon:"git"},
  {title:"How to Read an Open Source Issue", type:"Guide", time:"12 min", icon:"book"},
  {title:"Make Your First Pull Request", type:"Interactive", time:"25 min", icon:"code"},
  {title:"Testing Python Projects", type:"Tutorial", time:"22 min", icon:"terminal"},
  {title:"Maintainer Etiquette", type:"Guide", time:"9 min", icon:"users"},
  {title:"Debugging Like a Contributor", type:"Tutorial", time:"31 min", icon:"bug"},
];
