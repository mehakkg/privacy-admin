import { Shell } from "@/components/Shell";
import { CaseWorkspace } from "@/components/grievance/CaseWorkspace";

export const dynamic = "force-dynamic";

/** SH2 — Case workspace. Hosts most scenario screens as panels (D2). The slice drives GRV-2026-0412 regardless of id. */
export default function GrievanceCasePage() {
  return (
    <Shell active="/grievances" title="Case workspace">
      <CaseWorkspace />
    </Shell>
  );
}
