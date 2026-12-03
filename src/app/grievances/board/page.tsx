import { Shell } from "@/components/Shell";
import { GrievanceBoard } from "@/components/grievance/GrievanceBoard";

export const dynamic = "force-dynamic";

export default function GrievanceBoardPage() {
  return (
    <Shell active="/grievances/board" title="Board-ready packs">
      <GrievanceBoard />
    </Shell>
  );
}
