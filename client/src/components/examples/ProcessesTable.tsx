import { ProcessesTable } from "../processes-table";

const mockProcesses = [
  {
    id: "1",
    name: "Customer Import - Daily",
    projectName: "Customer Data Import",
    type: "scheduled" as const,
    status: "active" as const,
    lastRun: new Date("2024-11-18T08:00:00"),
    nextRun: new Date("2024-11-19T08:00:00"),
  },
  {
    id: "2",
    name: "Sales Data Stream",
    projectName: "Sales Analytics Pipeline",
    type: "streaming" as const,
    status: "active" as const,
    lastRun: new Date("2024-11-18T14:30:00"),
  },
  {
    id: "3",
    name: "Inventory Batch Load",
    projectName: "Inventory Sync",
    type: "batch" as const,
    status: "pending" as const,
    nextRun: new Date("2024-11-18T20:00:00"),
  },
];

export default function ProcessesTableExample() {
  return (
    <div className="p-8">
      <ProcessesTable
        processes={mockProcesses}
        onEdit={(p) => console.log("Edit process:", p.name)}
        onDelete={(p) => console.log("Delete process:", p.name)}
        onRun={(p) => console.log("Run process:", p.name)}
      />
    </div>
  );
}
