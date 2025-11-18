import { StatusBadge } from "../status-badge";

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4">
      <StatusBadge status="active" />
      <StatusBadge status="completed" />
      <StatusBadge status="pending" />
      <StatusBadge status="failed" />
      <StatusBadge status="draft" />
      <div className="w-full" />
      <StatusBadge status="active" size="sm" />
      <StatusBadge status="completed" size="sm" />
      <StatusBadge status="pending" size="sm" />
    </div>
  );
}
