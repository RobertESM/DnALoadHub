import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AuditTimeline } from "@/components/audit-timeline";
import { StatusBadge } from "@/components/status-badge";
import { FolderKanban, FileStack, TrendingUp, Activity } from "lucide-react";

//todo: remove mock functionality
const mockStats = [
  {
    title: "Active Projects",
    value: "12",
    change: "+2 this month",
    icon: FolderKanban,
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Running Processes",
    value: "28",
    change: "5 scheduled today",
    icon: FileStack,
    color: "text-green-600 dark:text-green-400",
  },
  {
    title: "Records Processed",
    value: "1.2M",
    change: "+18% from last week",
    icon: TrendingUp,
    color: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Success Rate",
    value: "98.5%",
    change: "Last 30 days",
    icon: Activity,
    color: "text-orange-600 dark:text-orange-400",
  },
];

const mockAuditEntries = [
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
];

const mockRecentProjects = [
  { name: "Customer Data Import", status: "active" as const, processes: 5 },
  { name: "Sales Analytics Pipeline", status: "completed" as const, processes: 3 },
  { name: "Inventory Sync", status: "pending" as const, processes: 2 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your data ingestion platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} data-testid={`card-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold font-mono">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Recent Activity</CardTitle>
            <CardDescription>Latest updates across your projects and processes</CardDescription>
          </CardHeader>
          <CardContent>
            <AuditTimeline entries={mockAuditEntries} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-semibold">Active Projects</CardTitle>
            <CardDescription>Your currently running projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRecentProjects.map((project) => (
                <div
                  key={project.name}
                  className="flex items-start justify-between gap-4 pb-4 border-b last:border-0 last:pb-0"
                  data-testid={`project-${project.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm mb-1 truncate">{project.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {project.processes} {project.processes === 1 ? "process" : "processes"}
                    </p>
                  </div>
                  <StatusBadge status={project.status} size="sm" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
