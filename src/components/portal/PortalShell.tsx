import type { ReactNode } from "react";
import Link from "next/link";
import { Home, FileCheck2, Inbox, MessageSquareWarning, Bell, UserCog, FileText, ShieldAlert, Boxes, ClipboardCheck, Building2, ArrowUpRight, type LucideIcon } from "lucide-react";
import type { Portal } from "@/lib/rolenav/portals";

const ICON: Record<string, LucideIcon> = {
  home: Home, "my-consents": FileCheck2, "my-requests": Inbox, grievances: MessageSquareWarning,
  notices: Bell, profile: UserCog, instructions: FileText, evidence: ClipboardCheck,
  incidents: ShieldAlert, "sub-processors": Boxes, "audit-requests": FileText, clients: Building2,
  assessments: ArrowUpRight,
};

/**
 * Flat shell for the external portals (Data Principal / Data Processor). No
 * sidebar, no role switcher — a brand bar + a horizontal task nav + the body.
 * On phones the nav becomes a bottom tab bar (first items).
 */
export function PortalShell({ portal, activeKey, children }: { portal: Portal; activeKey: string; children: ReactNode }) {
  return (
    <div className="pt-shell">
      <header className="pt-top">
        <div className="pt-brand"><span className="pt-brand-mark">mO</span> miniOrange Privacy</div>
        <div className="row" style={{ gap: 10, alignItems: "center" }}>
          <span className="pt-who">{portal.who}</span>
          <span className="pt-brand-mark" style={{ width: 30, height: 30, background: "#334155" }}>{portal.initials}</span>
        </div>
      </header>

      <nav className="pt-nav">
        {portal.nav.map((n) => {
          const Icon = ICON[n.key] ?? Home;
          const on = n.key === activeKey;
          return (
            <Link key={n.key} href={n.href} className={`pt-navlink${on ? " on" : ""}`}>
              <Icon size={15} strokeWidth={1.7} />
              {n.label}
              {n.badge ? <span className="pt-count">{n.badge}</span> : null}
              {n.ext ? <ArrowUpRight size={13} className="pt-ext" /> : null}
            </Link>
          );
        })}
      </nav>

      <main className="pt-body">{children}</main>

      <nav className="pt-bottombar" aria-label="Portal">
        {portal.nav.filter((n) => !n.ext).slice(0, 5).map((n) => {
          const Icon = ICON[n.key] ?? Home;
          const on = n.key === activeKey;
          return (
            <Link key={n.key} href={n.href} className={on ? "on" : ""}>
              <Icon size={18} strokeWidth={1.7} />
              {n.label.split(" ")[0]}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
