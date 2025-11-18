import { ProjectsTable } from "../projects-table";

const mockProjects = [
  {
    id: "1",
    name: "Customer Data Import",
    description: "Daily import of customer data from legacy CRM system",
    owner: "John Doe",
    status: "active" as const,
    createdAt: new Date("2024-01-15"),
    processCount: 5,
  },
  {
    id: "2",
    name: "Sales Analytics Pipeline",
    description: "Real-time sales data ingestion for analytics dashboard",
    owner: "Jane Smith",
    status: "completed" as const,
    createdAt: new Date("2024-02-01"),
    processCount: 3,
  },
  {
    id: "3",
    name: "Inventory Sync",
    description: "Hourly inventory synchronization from warehouse management system",
    owner: "Mike Johnson",
    status: "pending" as const,
    createdAt: new Date("2024-02-20"),
    processCount: 2,
  },
];

export default function ProjectsTableExample() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Projects Table (with data)</h3>
        <ProjectsTable
          projects={mockProjects}
          onEdit={(p) => console.log("Edit project:", p.name)}
          onDelete={(p) => console.log("Delete project:", p.name)}
          onView={(p) => console.log("View project:", p.name)}
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-4">Projects Table (empty state)</h3>
        <ProjectsTable projects={[]} />
      </div>
    </div>
  );
}
