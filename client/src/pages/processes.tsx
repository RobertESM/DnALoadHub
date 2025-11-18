import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Upload } from "lucide-react";
import { ProcessesTable, type Process } from "@/components/processes-table";
import { FileUpload } from "@/components/file-upload";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockProcesses: Process[] = [
  {
    id: "1",
    name: "Customer Import - Daily",
    projectName: "Customer Data Import",
    type: "scheduled",
    status: "active",
    lastRun: new Date("2024-11-18T08:00:00"),
    nextRun: new Date("2024-11-19T08:00:00"),
  },
  {
    id: "2",
    name: "Sales Data Stream",
    projectName: "Sales Analytics Pipeline",
    type: "streaming",
    status: "active",
    lastRun: new Date("2024-11-18T14:30:00"),
  },
  {
    id: "3",
    name: "Inventory Batch Load",
    projectName: "Inventory Sync",
    type: "batch",
    status: "pending",
    nextRun: new Date("2024-11-18T20:00:00"),
  },
];

export default function Processes() {
  const [processes] = useState(mockProcesses);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const { toast } = useToast();

  const filteredProcesses = processes.filter((process) =>
    process.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    process.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRun = (process: Process) => {
    console.log("Run process:", process.name);
    toast({
      title: "Process started",
      description: `${process.name} is now running.`,
    });
  };

  const handleEdit = (process: Process) => {
    console.log("Edit process:", process.name);
    toast({
      title: "Edit process",
      description: `Opening editor for ${process.name}`,
    });
  };

  const handleDelete = (process: Process) => {
    console.log("Delete process:", process.name);
    toast({
      title: "Process deleted",
      description: `${process.name} has been deleted.`,
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Processes</h1>
        <p className="text-sm text-muted-foreground">
          Configure and monitor data ingestion processes
        </p>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">All Processes</TabsTrigger>
            <TabsTrigger value="batch" data-testid="tab-batch">Batch</TabsTrigger>
            <TabsTrigger value="streaming" data-testid="tab-streaming">Streaming</TabsTrigger>
            <TabsTrigger value="scheduled" data-testid="tab-scheduled">Scheduled</TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-4">
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search processes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
                data-testid="input-search-processes"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setIsUploadDialogOpen(true)}
              data-testid="button-upload-file"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload File
            </Button>
            <Button data-testid="button-create-process">
              <Plus className="h-4 w-4 mr-2" />
              New Process
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <ProcessesTable
            processes={filteredProcesses}
            onRun={handleRun}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TabsContent>

        <TabsContent value="batch" className="space-y-4">
          <ProcessesTable
            processes={filteredProcesses.filter((p) => p.type === "batch")}
            onRun={handleRun}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TabsContent>

        <TabsContent value="streaming" className="space-y-4">
          <ProcessesTable
            processes={filteredProcesses.filter((p) => p.type === "streaming")}
            onRun={handleRun}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <ProcessesTable
            processes={filteredProcesses.filter((p) => p.type === "scheduled")}
            onRun={handleRun}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </TabsContent>
      </Tabs>

      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-light">Upload Data File</DialogTitle>
            <DialogDescription>
              Upload files to be processed by your configured ingestion processes
            </DialogDescription>
          </DialogHeader>
          <FileUpload
            onFilesSelected={(files) => {
              console.log("Files uploaded:", files.map((f) => f.name));
              toast({
                title: "Files uploaded",
                description: `${files.length} file(s) uploaded successfully.`,
              });
            }}
            accept=".csv,.xlsx,.json,.parquet"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
