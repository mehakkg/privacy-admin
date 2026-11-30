import type { ReactNode } from "react";
import { getSession } from "@/lib/session";
import { countUnread } from "@/lib/engines/notification";
import { requireSetupGate } from "@/lib/guards/setupGate";
import { getProfile, getSetupState } from "@/lib/setup/state";
import { profileComplete } from "@/lib/setup/plan";
import { allRequiredDone } from "@/lib/setup/tasks";
import { ShellFrame } from "@/components/ShellFrame";
import { type NavEntry, type NavGroup, type NavChild } from "@/components/SidebarNav";
import type { ActorRole } from "@/lib/domain";
import { personaFor, initialsOf, emailFor, SIGNED_IN_AS } from "@/lib/products/people";
import {
  ROLE_ORDER, MODULE_BY_KEY, type RoleKey, type Macro,
  visibleSubs, labelFor, moduleHref,
} from "@/lib/rolenav/ia";

const INTERNAL_ROLES: RoleKey[] = ["admin", "dpo", "ciso", "grievance_officer", "legal"];
function asRoleKey(role: ActorRole): RoleKey {
  return (INTERNAL_ROLES as string[]).includes(role) ? (role as RoleKey) : "admin";
}

/**
 * Build the role-filtered, role-ordered sidebar from the master IA
 * (DPDP_Left_Nav_by_Role_v2.xlsx). Dashboard pins first; Setup shows until
 * go-live; then the role's ordered modules, grouped under their macro labels in
 * the role's macro order. A module appears only if the role can see ≥1 child;
 * Read access renders an eye marker and read-only pages.
 */
function navForRole(role: RoleKey, showSetup: boolean): NavEntry[] {
  const out: NavEntry[] = [];
  if (showSetup) out.push({ key: "setup", label: "Getting started", href: "/setup", ready: true } as NavGroup);
  out.push({ key: "home", label: "Dashboard", href: "/home", ready: true } as NavGroup);

  let currentMacro: Macro | null = null;
  for (const item of ROLE_ORDER[role]) {
    const m = MODULE_BY_KEY[item.key];
    if (!m) continue;
    if (m.macro !== currentMacro) {
      out.push({ section: m.macro });
      currentMacro = m.macro;
    }
    const label = labelFor(m, role);
    if (m.subs) {
      const subs = visibleSubs(m, role);
      if (subs.length === 0) continue;
      const children: NavChild[] = subs.map((s) => ({
        href: s.href, label: s.label, ready: true, read: s.access[role] === "Read",
      }));
      out.push({
        key: m.key, label, href: moduleHref(m, role), ready: true,
        badge: item.badge, badgeLabel: item.badgeLabel, children,
      });
    } else {
      const lv = m.leafAccess?.[role] ?? "—";
      if (lv === "—") continue;
      out.push({
        key: m.key, label, href: m.leafHref ?? "/home", ready: true,
        badge: item.badge, badgeLabel: item.badgeLabel, read: lv === "Read",
      });
    }
  }
  return out;
}

export async function Shell({
  active,
  children,
}: {
  active: string;
  /** Kept for call-site compatibility; the shell no longer shows a title bar. */
  title?: string;
  children: ReactNode;
}) {
  // Single chokepoint for the setup route guard. Every page renders through Shell,
  // so guarding here covers all of them. Explore freely: only an unfinished profile
  // (Admin/DPO) or an unseen plan redirects; the setup routes exempt themselves.
  await requireSetupGate(active);

  const session = await getSession();
  const [unread, setupProfile, setupState] = await Promise.all([
    countUnread(session.role),
    getProfile(),
    getSetupState(),
  ]);

  // Setup leaf ("Getting started") shows above Dashboard until go-live is done.
  const showSetup = profileComplete(setupProfile) && !allRequiredDone(setupState);

  // Avatar + identity follow the Acting-as persona (switcher-revision §4.3); the
  // account menu shows the real signed-in user separately. The sidebar is built
  // from the role-driven master IA (DPDP_Left_Nav_by_Role_v2.xlsx).
  const persona = personaFor(session.role);
  const name = persona.name;
  const email = emailFor(name);

  return (
    <ShellFrame
      nav={navForRole(asRoleKey(session.role), showSetup)}
      active={active}
      initials={initialsOf(name)}
      name={name}
      email={email}
      signedInName={SIGNED_IN_AS.name}
      signedInEmail={SIGNED_IN_AS.email}
      currentRole={session.role}
      unread={unread}
    >
      {children}
    </ShellFrame>
  );
}
