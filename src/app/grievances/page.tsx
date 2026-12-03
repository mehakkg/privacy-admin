import { Shell } from "@/components/Shell";
import { GrievanceQueue } from "@/components/grievance/GrievanceQueue";

export const dynamic = "force-dynamic";

/** SH1 — Grievance queue (clock-first, W1 spine). The GO's home. */
export default function GrievancesPage() {
  return (
    <Shell active="/grievances" title="Grievances">
      <GrievanceQueue />
    </Shell>
  );
}
