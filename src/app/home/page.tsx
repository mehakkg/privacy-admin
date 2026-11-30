import { Shell } from "@/components/Shell";
import { getCurrentRole } from "@/lib/session";
import { personaFor } from "@/lib/products/people";
import { RoleDashboard } from "@/components/dash/RoleDashboard";
import type { RoleKey } from "@/lib/rolenav/ia";

export const dynamic = "force-dynamic";

const INTERNAL: RoleKey[] = ["admin", "dpo", "ciso", "grievance_officer", "legal"];

/**
 * Role-specific dashboard (DPDP_Left_Nav_by_Role_v2.xlsx). Every internal role
 * lands here; the content answers "what needs me now" for that role. Switch the
 * acting-as persona to see each role's home. External portals live elsewhere
 * (/portal/principal, /portal/processor).
 */
export default async function HomePage() {
  const roleRaw = await getCurrentRole();
  const role: RoleKey = (INTERNAL as string[]).includes(roleRaw) ? (roleRaw as RoleKey) : "admin";
  const firstName = personaFor(roleRaw).name.split(" ")[0];

  return (
    <Shell active="/home" title="Dashboard">
      <RoleDashboard role={role} firstName={firstName} />
    </Shell>
  );
}
