import { Shell } from "@/components/Shell";
import { GrievanceAppeals } from "@/components/grievance/GrievanceAppeals";

export const dynamic = "force-dynamic";

export default function GrievanceAppealsPage() {
  return (
    <Shell active="/grievances/appeals" title="Appeals">
      <GrievanceAppeals />
    </Shell>
  );
}
