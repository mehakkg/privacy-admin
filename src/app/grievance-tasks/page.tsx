import { Shell } from "@/components/Shell";
import { getCurrentRole } from "@/lib/session";
import { GrievanceTaskInbox } from "@/components/grievance/GrievanceTaskInbox";

export const dynamic = "force-dynamic";

/** SH4 — "Grievance tasks" inbox inside the Admin and DPO queues. */
export default async function GrievanceTasksPage() {
  const role = await getCurrentRole();
  return (
    <Shell active="/grievance-tasks" title="Grievance tasks">
      <GrievanceTaskInbox role={role === "dpo" ? "DPO" : "Admin"} />
    </Shell>
  );
}
