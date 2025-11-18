import { format } from "date-fns";
import { User, Edit, Plus, Trash2, Play } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface AuditEntry {
  id: string;
  action: "created" | "updated" | "deleted" | "executed";
  entityType: "project" | "process";
  entityName: string;
  user: string;
  timestamp: Date;
  details?: string;
}

interface AuditTimelineProps {
  entries: AuditEntry[];
}

const actionConfig = {
  created: { icon: Plus, label: "Created", color: "text-green-600 dark:text-green-400" },
  updated: { icon: Edit, label: "Updated", color: "text-blue-600 dark:text-blue-400" },
  deleted: { icon: Trash2, label: "Deleted", color: "text-red-600 dark:text-red-400" },
  executed: { icon: Play, label: "Executed", color: "text-purple-600 dark:text-purple-400" },
};

export function AuditTimeline({ entries }: AuditTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <User className="h-12 w-12 text-muted-foreground/30 mb-3" />
        <p className="text-sm text-muted-foreground">No audit entries yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {entries.map((entry, index) => {
        const config = actionConfig[entry.action];
        const Icon = config.icon;
        const initials = entry.user
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2);

        return (
          <div
            key={entry.id}
            className="flex gap-4 pb-6 relative"
            data-testid={`audit-entry-${entry.id}`}
          >
            {index !== entries.length - 1 && (
              <div className="absolute left-5 top-12 bottom-0 w-px bg-border" />
            )}
            
            <div className="flex-shrink-0">
              <Avatar className="h-10 w-10 border-2 border-background relative z-10">
                <AvatarFallback className="text-xs font-semibold">{initials}</AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1 min-w-0 pt-1">
              <div className="flex items-start gap-2 mb-1">
                <Icon className={`h-4 w-4 mt-0.5 ${config.color}`} />
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{entry.user}</span>{" "}
                    <span className="text-muted-foreground">{config.label.toLowerCase()}</span>{" "}
                    <span className="font-medium">{entry.entityType}</span>{" "}
                    <span className="font-semibold">{entry.entityName}</span>
                  </p>
                  {entry.details && (
                    <p className="text-sm text-muted-foreground mt-1">{entry.details}</p>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(entry.timestamp, "MMM dd, yyyy 'at' HH:mm")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
