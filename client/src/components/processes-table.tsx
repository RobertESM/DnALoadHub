import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, MoreVertical, FileStack, Play } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "./status-badge";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

export interface Process {
  id: string;
  name: string;
  projectName: string;
  type: "batch" | "streaming" | "scheduled";
  status: "active" | "completed" | "pending" | "failed" | "draft";
  lastRun?: Date;
  nextRun?: Date;
}

interface ProcessesTableProps {
  processes: Process[];
  onEdit?: (process: Process) => void;
  onDelete?: (process: Process) => void;
  onRun?: (process: Process) => void;
}

export function ProcessesTable({ processes, onEdit, onDelete, onRun }: ProcessesTableProps) {
  if (processes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FileStack className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No processes configured</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Create your first data ingestion process to start loading data.
        </p>
      </div>
    );
  }

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "streaming":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
      case "batch":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "scheduled":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
      default:
        return "";
    }
  };

  return (
    <div className="border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Process Name</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Project</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Type</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Status</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Last Run</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Next Run</TableHead>
            <TableHead className="w-16"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {processes.map((process) => (
            <TableRow key={process.id} className="hover-elevate" data-testid={`row-process-${process.id}`}>
              <TableCell className="font-medium">{process.name}</TableCell>
              <TableCell className="text-muted-foreground">{process.projectName}</TableCell>
              <TableCell>
                <Badge variant="outline" className={`${getTypeBadgeColor(process.type)} text-xs`}>
                  {process.type}
                </Badge>
              </TableCell>
              <TableCell>
                <StatusBadge status={process.status} size="sm" />
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {process.lastRun ? format(process.lastRun, "MMM dd, HH:mm") : "—"}
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {process.nextRun ? format(process.nextRun, "MMM dd, HH:mm") : "—"}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" data-testid={`button-actions-${process.id}`}>
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onRun?.(process)} data-testid={`button-run-${process.id}`}>
                      <Play className="h-4 w-4 mr-2" />
                      Run Now
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit?.(process)} data-testid={`button-edit-${process.id}`}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => onDelete?.(process)}
                      className="text-destructive"
                      data-testid={`button-delete-${process.id}`}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
