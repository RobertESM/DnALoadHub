import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUp, FileCheck, FileX, Clock, CheckCircle2 } from "lucide-react";
import { AuditTimeline } from "@/components/audit-timeline";

//todo: remove mock functionality
const mockStats = [
  {
    title: "Pendiente",
    value: "8",
    description: "Archivos esperando carga",
    icon: Clock,
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
  },
  {
    title: "En Validación",
    value: "3",
    description: "Validando reglas de calidad",
    icon: FileUp,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    title: "Aceptado",
    value: "12",
    description: "Listos para cargar",
    icon: FileCheck,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-100 dark:bg-green-900/30",
  },
  {
    title: "Rechazado",
    value: "2",
    description: "No pasaron validación",
    icon: FileX,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-100 dark:bg-red-900/30",
  },
  {
    title: "Finalizado",
    value: "156",
    description: "Cargas completadas",
    icon: CheckCircle2,
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
];

const mockRecentActivity = [
  {
    id: "1",
    action: "executed" as const,
    entityType: "process" as const,
    entityName: "Importación Clientes - Mensual",
    user: "Juan Pérez",
    timestamp: new Date("2024-11-18T14:30:00"),
    details: "Archivo cargado exitosamente con 1,234 registros procesados",
  },
  {
    id: "2",
    action: "updated" as const,
    entityType: "project" as const,
    entityName: "Pipeline Ventas Analytics",
    user: "María García",
    timestamp: new Date("2024-11-18T10:15:00"),
    details: "Proceso actualizado con nuevas validaciones de esquema",
  },
  {
    id: "3",
    action: "created" as const,
    entityType: "process" as const,
    entityName: "Sincronización Inventario",
    user: "Carlos Rodríguez",
    timestamp: new Date("2024-11-17T16:45:00"),
  },
];

export default function Inicio() {
  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Inicio</h1>
        <p className="text-sm text-muted-foreground">
          Resumen de estados y actividad reciente de cargas
        </p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-6">Estado de Procesos Activos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {mockStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} data-testid={`card-status-${stat.title.toLowerCase()}`}>
                <CardHeader className="space-y-0 pb-4">
                  <div className={`inline-flex h-12 w-12 items-center justify-center mb-4 ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <CardTitle className="text-2xl font-semibold font-mono">{stat.value}</CardTitle>
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    {stat.title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Actividad Reciente</CardTitle>
          <CardDescription>Últimas acciones en el sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <AuditTimeline entries={mockRecentActivity} />
        </CardContent>
      </Card>
    </div>
  );
}
