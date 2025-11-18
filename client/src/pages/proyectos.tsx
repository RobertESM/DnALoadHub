import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Upload, FileText, AlertCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { PeriodSelector } from "@/components/period-selector";

//todo: remove mock functionality
type ProcessStatus = "pending" | "validating" | "accepted" | "rejected";

const mockProjects = [
  {
    id: "1",
    name: "Importación Datos Clientes",
    description: "Proyecto para centralizar la carga diaria de información de clientes desde el sistema CRM legacy",
    processes: [
      {
        id: "p1",
        name: "Clientes - Carga Mensual",
        description: "Carga mensual de datos maestros de clientes con validaciones de integridad",
        status: "pending" as ProcessStatus,
        frequency: "monthly" as const,
        currentPeriod: "2024-11",
        columns: [
          { name: "id_cliente", type: "integer", required: true, validations: ["no_nulls", "greater_than_zero"] },
          { name: "nombre_completo", type: "text", required: true, validations: ["no_nulls", "max_length:100"] },
          { name: "email", type: "text", required: true, validations: ["pattern:email"] },
          { name: "fecha_registro", type: "date", required: true, validations: ["format:YYYY-MM-DD"] },
        ],
      },
      {
        id: "p2",
        name: "Transacciones - Carga Semanal",
        description: "Carga semanal de transacciones de clientes",
        status: "validating" as ProcessStatus,
        frequency: "weekly" as const,
        currentPeriod: "2024-W47",
        columns: [
          { name: "id_transaccion", type: "integer", required: true, validations: ["no_nulls"] },
          { name: "id_cliente", type: "integer", required: true, validations: ["no_nulls"] },
          { name: "monto", type: "float", required: true, validations: ["greater_than_zero"] },
          { name: "fecha", type: "datetime", required: true, validations: ["format:YYYY-MM-DD HH:mm"] },
        ],
      },
    ],
  },
  {
    id: "2",
    name: "Pipeline Analytics Ventas",
    description: "Ingesta de datos de ventas en tiempo real para el dashboard analítico",
    processes: [
      {
        id: "p3",
        name: "Ventas - A Demanda",
        description: "Carga manual de archivos de ventas cuando sea necesario",
        status: "accepted" as ProcessStatus,
        frequency: "on_demand" as const,
        currentPeriod: "2024-11-18",
        columns: [
          { name: "id_venta", type: "integer", required: true, validations: ["no_nulls"] },
          { name: "producto", type: "text", required: true, validations: ["no_nulls", "uppercase"] },
          { name: "cantidad", type: "integer", required: true, validations: ["min_value:1"] },
          { name: "precio_unitario", type: "float", required: true, validations: ["greater_than_zero"] },
        ],
      },
    ],
  },
];

const statusConfig: Record<ProcessStatus, { label: string; color: string }> = {
  pending: { label: "Pendiente", color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
  validating: { label: "En Validación", color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
  accepted: { label: "Aceptado", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  rejected: { label: "Rechazado", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
};

export default function Proyectos() {
  const [selectedProcess, setSelectedProcess] = useState<any>(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [replacementDialogOpen, setReplacementDialogOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  //todo: remove mock functionality
  const existingUploads = new Set(["2024-11", "2024-W47"]); // Mock existing period uploads

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const checkAndUpload = () => {
    if (!selectedFile) {
      toast({
        title: "Error",
        description: "Por favor selecciona un archivo",
        variant: "destructive",
      });
      return;
    }

    // Check if period already has upload
    const periodKey = selectedProcess?.frequency === "on_demand" 
      ? "on_demand" 
      : selectedPeriod;
    
    if (selectedProcess?.frequency !== "on_demand" && existingUploads.has(periodKey)) {
      setReplacementDialogOpen(true);
    } else {
      confirmUpload();
    }
  };

  const confirmUpload = () => {
    toast({
      title: "Archivo cargado",
      description: "El archivo ha sido cargado y está en validación",
    });
    setUploadDialogOpen(false);
    setReplacementDialogOpen(false);
    setSelectedFile(null);
    setSelectedPeriod("");
  };

  const handleUpload = () => {
    checkAndUpload();
  };

  const handleDownloadTemplate = (process: any) => {
    toast({
      title: "Descargando plantilla",
      description: `Generando plantilla para ${process.name}`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Mis Proyectos / Procesos</h1>
        <p className="text-sm text-muted-foreground">
          Proyectos y procesos asignados según su rol
        </p>
      </div>

      <Accordion type="multiple" className="space-y-4">
        {mockProjects.map((project) => (
          <AccordionItem
            key={project.id}
            value={project.id}
            className="border bg-card"
            data-testid={`accordion-project-${project.id}`}
          >
            <AccordionTrigger className="px-6 py-4 hover-elevate">
              <div className="flex items-start gap-4 text-left">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{project.name}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
                <Badge variant="outline" className="mt-1">
                  {project.processes.length} {project.processes.length === 1 ? "Proceso" : "Procesos"}
                </Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-4 pt-4">
                {project.processes.map((process) => (
                  <Card key={process.id} data-testid={`card-process-${process.id}`}>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-base font-semibold mb-2">{process.name}</CardTitle>
                          <CardDescription className="text-sm">{process.description}</CardDescription>
                        </div>
                        <Badge variant="outline" className={statusConfig[process.status].color}>
                          {statusConfig[process.status].label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Frecuencia de Carga
                          </Label>
                          <p className="mt-1 capitalize">{process.frequency.replace("_", " ")}</p>
                        </div>
                        <div>
                          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Período Actual
                          </Label>
                          <p className="mt-1 font-mono">{process.currentPeriod}</p>
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 block">
                          Validaciones por Campo
                        </Label>
                        <div className="border divide-y">
                          {process.columns.map((column: any, idx: number) => (
                            <div key={idx} className="p-4 hover-elevate">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="font-mono text-sm font-medium">{column.name}</span>
                                    {column.required && (
                                      <Badge variant="outline" className="text-xs">Requerido</Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground capitalize">Tipo: {column.type}</p>
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {column.validations.map((validation: string, vidx: number) => (
                                  <Badge key={vidx} variant="outline" className="text-xs bg-muted/50">
                                    {validation}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadTemplate(process)}
                          data-testid={`button-download-template-${process.id}`}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Descargar Plantilla
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedProcess(process);
                            setUploadDialogOpen(true);
                          }}
                          disabled={process.status === "validating"}
                          data-testid={`button-upload-${process.id}`}
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          Cargar Archivo
                        </Button>
                        {process.status === "rejected" && (
                          <Button
                            variant="outline"
                            size="sm"
                            data-testid={`button-review-errors-${process.id}`}
                          >
                            <AlertCircle className="h-4 w-4 mr-2" />
                            Revisar Errores
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Dialog open={uploadDialogOpen} onOpenChange={(open) => {
        setUploadDialogOpen(open);
        if (!open) {
          setSelectedFile(null);
          setSelectedPeriod("");
        }
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cargar Archivo</DialogTitle>
            <DialogDescription>
              {selectedProcess?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <PeriodSelector
              frequency={selectedProcess?.frequency || "monthly"}
              value={selectedPeriod}
              onChange={setSelectedPeriod}
            />

            <div>
              <Label htmlFor="file-upload" className="text-xs font-semibold uppercase tracking-wider">
                Seleccionar archivo <span className="text-destructive">*</span>
              </Label>
              <Input 
                id="file-upload" 
                type="file" 
                className="mt-2" 
                onChange={handleFileSelect}
                data-testid="input-file-upload" 
              />
              {selectedFile && (
                <p className="text-sm text-muted-foreground mt-2">
                  Archivo: {selectedFile.name}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button 
                variant="outline" 
                onClick={() => {
                  setUploadDialogOpen(false);
                  setSelectedFile(null);
                  setSelectedPeriod("");
                }}
              >
                Cancelar
              </Button>
              <Button 
                onClick={handleUpload} 
                disabled={!selectedFile || (selectedProcess?.frequency !== "on_demand" && !selectedPeriod)}
                data-testid="button-confirm-upload"
              >
                Cargar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={replacementDialogOpen} onOpenChange={setReplacementDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Reemplazo</AlertDialogTitle>
            <AlertDialogDescription>
              Ya existe un archivo cargado para el período <strong>{selectedPeriod}</strong>.
              ¿Desea reemplazarlo con el nuevo archivo?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-replacement">Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmUpload} data-testid="button-confirm-replacement">
              Reemplazar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
