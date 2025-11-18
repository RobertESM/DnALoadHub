import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Database, Clock } from "lucide-react";

//todo: remove mock functionality
const mockMetrics = [
  {
    title: "Total Records Loaded",
    value: "24.5M",
    change: "+12% vs last month",
    icon: Database,
  },
  {
    title: "Avg Processing Time",
    value: "2.3s",
    change: "-15% improvement",
    icon: Clock,
  },
  {
    title: "Success Rate",
    value: "98.7%",
    change: "+0.5% this week",
    icon: TrendingUp,
  },
  {
    title: "Active Pipelines",
    value: "28",
    change: "5 running now",
    icon: BarChart3,
  },
];

export default function Analytics() {
  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Analytics</h1>
        <p className="text-sm text-muted-foreground">
          Monitor performance and track key metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-semibold font-mono">{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Performance Overview</CardTitle>
          <CardDescription>
            Detailed analytics and visualizations coming soon
          </CardDescription>
        </CardHeader>
        <CardContent className="h-64 flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Chart components will be integrated in the full application
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
