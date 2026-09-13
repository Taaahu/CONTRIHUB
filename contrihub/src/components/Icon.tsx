import {
  Activity, ArrowLeft, ArrowRight, Award, Bell, BookOpen, Bot, Bug, Check,
  ChevronDown, ChevronRight, CircleHelp, Clock3, Cloud, Code2, Command, Cpu,
  ExternalLink, FileCode2, Filter, Flame, Folder, GitBranch, GitCommit,
  Github, Globe2, GraduationCap, HeartHandshake, Home, LayoutDashboard,
  Lightbulb, LockKeyhole, Menu, MessageCircle, Monitor, MoreHorizontal,
  Package, PanelLeft, Play, Plus, Rocket, Search, Settings, ShieldCheck,
  Sparkles, Star, Terminal, Trophy, Users, X, Zap
} from "lucide-react";

const icons: Record<string, any> = { cloud:Cloud,
  activity:Activity, award:Award, bell:Bell, book:BookOpen, bot:Bot, bug:Bug,
  check:Check, clock:Clock3, code:Code2, command:Command, cpu:Cpu,
  external:ExternalLink, file:FileCode2, filter:Filter, flame:Flame, folder:Folder,
  branch:GitBranch, commit:GitCommit, github:Github, globe:Globe2, grad:GraduationCap,
  heart:HeartHandshake, home:Home, dashboard:LayoutDashboard, idea:Lightbulb,
  lock:LockKeyhole, menu:Menu, message:MessageCircle, monitor:Monitor,
  more:MoreHorizontal, package:Package, panel:PanelLeft, play:Play, plus:Plus,
  rocket:Rocket, search:Search, settings:Settings, shield:ShieldCheck,
  sparkles:Sparkles, star:Star, terminal:Terminal, trophy:Trophy, users:Users,
  x:X, zap:Zap, chevron:ChevronRight, down:ChevronDown, right:ArrowRight, left:ArrowLeft
};

export function Icon({name, size=18, strokeWidth=1.8, className=""}:{name:string,size?:number,strokeWidth?:number,className?:string}) {
  const I = icons[name] || CircleHelp;
  return <I size={size} strokeWidth={strokeWidth} className={className} />;
}
