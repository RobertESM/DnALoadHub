import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, MoreVertical, FolderOpen } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatusBadge } from "./status-badge";
import { format } from "date-fns";

export interface Project {
  id: string;
  name: string;
  description: string;
  owner: string;
  status: "active" | "completed" | "pending" | "failed" | "draft";
  createdAt: Date;
  processCount: number;
}

interface ProjectsTableProps {
  projects: Project[];
  onEdit?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  onView?: (project: Project) => void;
}

export function ProjectsTable({ projects, onEdit, onDelete, onView }: ProjectsTableProps) {
  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <FolderOpen className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No projects yet</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Get started by creating your first data ingestion project.
        </p>
      </div>
    );
  }

  return (
    <div className="border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Project Name</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Description</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Owner</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Status</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Processes</TableHead>
            <TableHead className="font-semibold uppercase text-xs tracking-wider">Created</TableHead>
            <TableHead className="w-16"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((project) => (
            <TableRow
              key={project.id}
              className="hover-elevate cursor-pointer"
              onClick={() => onView?.(project)}
              data-testid={`row-project-${project.id}`}
            >
              <TableCell className="font-medium">{project.name}</TableCell>
              <TableCell className="text-muted-foreground max-w-md truncate">
                {project.description}
              </TableCell>
              <TableCell>{project.owner}</TableCell>
              <TableCell>
                <StatusBadge status={project.status} size="sm" />
              </TableCell>
              <TableCell className="font-mono">{project.processCount}</TableCell>
              <TableCell className="text-muted-foreground">
                {format(project.createdAt, "MMM dd, yyyy")}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon" data-testid={`button-actions-${project.id}`}>
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit?.(project);
                      }}
                      data-testid={`button-edit-${project.id}`}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete?.(project);
                      }}
                      className="text-destructive"
                      data-testid={`button-delete-${project.id}`}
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
