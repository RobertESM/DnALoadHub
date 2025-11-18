import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { ProjectsTable, type Project } from "@/components/projects-table";
import { ProjectForm } from "@/components/project-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockProjects: Project[] = [
  {
    id: "1",
    name: "Customer Data Import",
    description: "Daily import of customer data from legacy CRM system",
    owner: "John Doe",
    status: "active",
    createdAt: new Date("2024-01-15"),
    processCount: 5,
  },
  {
    id: "2",
    name: "Sales Analytics Pipeline",
    description: "Real-time sales data ingestion for analytics dashboard",
    owner: "Jane Smith",
    status: "completed",
    createdAt: new Date("2024-02-01"),
    processCount: 3,
  },
  {
    id: "3",
    name: "Inventory Sync",
    description: "Hourly inventory synchronization from warehouse management system",
    owner: "Mike Johnson",
    status: "pending",
    createdAt: new Date("2024-02-20"),
    processCount: 2,
  },
];

export default function Projects() {
  const [projects] = useState(mockProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { toast } = useToast();

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = (values: any) => {
    console.log("Create project:", values);
    toast({
      title: "Project created",
      description: `${values.name} has been created successfully.`,
    });
    setIsCreateDialogOpen(false);
  };

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setIsCreateDialogOpen(true);
  };

  const handleDelete = (project: Project) => {
    setSelectedProject(project);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedProject) {
      console.log("Delete project:", selectedProject.name);
      toast({
        title: "Project deleted",
        description: `${selectedProject.name} has been deleted.`,
        variant: "destructive",
      });
    }
    setIsDeleteDialogOpen(false);
    setSelectedProject(null);
  };

  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Projects</h1>
        <p className="text-sm text-muted-foreground">
          Manage your data ingestion projects
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-projects"
          />
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)} data-testid="button-create-project">
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      <ProjectsTable
        projects={filteredProjects}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={(p) => console.log("View project:", p.name)}
      />

      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light">
              {selectedProject ? "Edit Project" : "Create New Project"}
            </DialogTitle>
            <DialogDescription>
              {selectedProject
                ? "Update the project information below"
                : "Fill in the details to create a new data ingestion project"}
            </DialogDescription>
          </DialogHeader>
          <ProjectForm
            initialValues={selectedProject || undefined}
            onSubmit={handleCreate}
            onCancel={() => {
              setIsCreateDialogOpen(false);
              setSelectedProject(null);
            }}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Project</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{selectedProject?.name}"? This action cannot be undone.
              All associated processes will also be removed.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
