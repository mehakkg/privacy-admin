import type { ReactNode } from "react";
import Link from "next/link";
import {
  Home, ClipboardCheck, AlertTriangle, ListChecks, Users, Box, Lightbulb,
  Workflow, SlidersHorizontal, HelpCircle, Settings, Search, Bell, ChevronDown, Plus,
  type LucideIcon,
} from "lucide-react";
import { REEVE_NAV, REEVE_FOOT } from "@/lib/reeve/data";

const ICON: Record<string, LucideIcon> = {
  home: Home, approvals: ClipboardCheck, incidents: AlertTriangle, tasks: ListChecks,
  agents: Users, operations: Box, insights: Lightbulb, workflows: Workflow,
  control: SlidersHorizontal, help: HelpCircle, settings: Settings,
};

/**
 * Reeve shell — slim icon rail + top bar, teal theme. Isolated from the DPDP
 * app shell; scoped under `.rv-app` so its tokens don't leak.
 */
export function ReeveShell({ active, children }: { active: string; children: ReactNode }) {
  const rail = (key: string, label: string, href: string, badge?: number) => {
    const Icon = ICON[key] ?? Home;
    const on = key === active;
    return (
      <Link key={key} href={href} className={`rv-rail${on ? " on" : ""}`}>
        <span className="rv-rail-ic"><Icon size={18} strokeWidth={1.8} />{badge ? <span className="rv-rail-badge">{badge}</span> : null}</span>
        <span className="rv-rail-l">{label}</span>
      </Link>
    );
  };

  return (
    <div className="rv-app">
      <aside className="rv-side">
        <div className="rv-logo"><span className="rv-logo-mark" /></div>
        <nav className="rv-rails">{REEVE_NAV.map((n) => rail(n.key, n.label, n.href, n.badge))}</nav>
        <nav className="rv-rails rv-rails-foot">{REEVE_FOOT.map((n) => rail(n.key, n.label, n.href))}</nav>
      </aside>

      <div className="rv-shell">
        <header className="rv-top">
          <button className="rv-ws">
            <span className="rv-ws-mark">N</span>
            <span className="rv-ws-name">Northstar Retail</span>
            <span className="rv-ws-plan">Business</span>
            <ChevronDown size={14} />
          </button>
          <div className="rv-search">
            <Search size={15} />
            <input placeholder="Ask Reeve or search" />
            <span className="rv-kbd">⌘K</span>
          </div>
          <div className="rv-top-right">
            <button className="rv-iconbtn"><Bell size={17} /><span className="rv-bell-dot">5</span></button>
            <span className="rv-avatar">MG</span>
          </div>
        </header>
        <main className="rv-main">{children}</main>
      </div>
    </div>
  );
}

export { Plus };
