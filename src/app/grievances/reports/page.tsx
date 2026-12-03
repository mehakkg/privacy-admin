import { Shell } from "@/components/Shell";
import { GrievanceReports } from "@/components/grievance/GrievanceReports";

export const dynamic = "force-dynamic";

export default function GrievanceReportsPage() {
  return (
    <Shell active="/grievances/reports" title="Grievance report">
      <GrievanceReports />
    </Shell>
  );
}
