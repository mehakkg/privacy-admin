import { Shell } from "@/components/Shell";
import { GrievanceSettings } from "@/components/grievance/GrievanceSettings";

export const dynamic = "force-dynamic";

export default function GrievanceSettingsPage() {
  return (
    <Shell active="/grievances/settings" title="Grievance settings">
      <GrievanceSettings />
    </Shell>
  );
}
