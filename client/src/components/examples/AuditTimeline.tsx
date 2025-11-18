import { AuditTimeline } from "../audit-timeline";

const mockEntries = [
  {
    id: "1",
    action: "executed" as const,
    entityType: "process" as const,
    entityName: "Customer Import - Daily",
    user: "John Doe",
    timestamp: new Date("2024-11-18T14:30:00"),
    details: "Process completed successfully with 1,234 records processed",
  },
  {
    id: "2",
    action: "updated" as const,
    entityType: "project" as const,
    entityName: "Sales Analytics Pipeline",
    user: "Jane Smith",
    timestamp: new Date("2024-11-18T10:15:00"),
    details: "Updated project description and owner information",
  },
  {
    id: "3",
    action: "created" as const,
    entityType: "process" as const,
    entityName: "Inventory Batch Load",
    user: "Mike Johnson",
    timestamp: new Date("2024-11-17T16:45:00"),
  },
  {
    id: "4",
    action: "deleted" as const,
    entityType: "project" as const,
    entityName: "Legacy Data Migration",
    user: "Sarah Williams",
    timestamp: new Date("2024-11-16T09:20:00"),
    details: "Project archived after successful completion",
  },
];

export default function AuditTimelineExample() {
  return (
    <div className="max-w-2xl p-8">
      <h3 className="text-xl font-light mb-8">Recent Activity</h3>
      <AuditTimeline entries={mockEntries} />
    </div>
  );
}
