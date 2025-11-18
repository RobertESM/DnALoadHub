import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Search } from "lucide-react";
import { format } from "date-fns";

//todo: remove mock functionality
const mockHistory = [
  {
    id: "1",
    projectName: "Importación Datos Clientes",
    processName: "Clientes - Carga Mensual",
    user: "Juan Pérez",
    fileName: "clientes_2024_11.csv",
    period: "2024-11",
    uploadDate: new Date("2024-11-15T14:30:00"),
    status: "completed" as const,
    attempts: 1,
  },
  {
    id: "2",
    projectName: "Pipeline Analytics Ventas",
    processName: "Ventas - A Demanda",
    user: "María García",
    fileName: "ventas_20241118.xlsx",
    period: "2024-11-18",
    uploadDate: new Date("2024-11-18T10:15:00"),
    status: "completed" as const,
    attempts: 2,
  },
  {
    id: "3",
    projectName: "Importación Datos Clientes",
    processName: "Transacciones - Carga Semanal",
    user: "Carlos Rodríguez",
    fileName: "transacciones_w47.csv",
    period: "2024-W47",
    uploadDate: new Date("2024-11-12T16:45:00"),
    status: "rejected" as const,
    attempts: 4,
  },
  {
    id: "4",
    projectName: "Pipeline Analytics Ventas",
    processName: "Ventas - A Demanda",
    user: "Ana Martínez",
    fileName: "ventas_20241110.xlsx",
    period: "2024-11-10",
    uploadDate: new Date("2024-11-10T09:20:00"),
    status: "completed" as const,
    attempts: 5,
  },
];

const statusConfig = {
  completed: { label: "Finalizado", color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  rejected: { label: "Rechazado", color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
};

export default function Historico() {
  const [filters, setFilters] = useState({
    project: "",
    process: "",
    user: "",
    dateFrom: "",
    dateTo: "",
  });

  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Histórico / Descargas</h1>
        <p className="text-sm text-muted-foreground">
          Bitácora de cargas completadas y archivos disponibles para descarga
        </p>
      </div>

      <div className="border p-6 space-y-6">
        <h2 className="text-lg font-semibold">Filtros de Búsqueda</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <Label htmlFor="filter-project" className="text-xs font-semibold uppercase tracking-wider">
              Proyecto
            </Label>
            <Select onValueChange={(value) => setFilters({ ...filters, project: value })}>
              <SelectTrigger id="filter-project" className="mt-2" data-testid="select-filter-project">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="1">Importación Datos Clientes</SelectItem>
                <SelectItem value="2">Pipeline Analytics Ventas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="filter-process" className="text-xs font-semibold uppercase tracking-wider">
              Proceso
            </Label>
            <Select onValueChange={(value) => setFilters({ ...filters, process: value })}>
              <SelectTrigger id="filter-process" className="mt-2" data-testid="select-filter-process">
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="p1">Clientes - Carga Mensual</SelectItem>
                <SelectItem value="p2">Transacciones - Carga Semanal</SelectItem>
                <SelectItem value="p3">Ventas - A Demanda</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="filter-user" className="text-xs font-semibold uppercase tracking-wider">
              Usuario
            </Label>
            <Input
              id="filter-user"
              placeholder="Nombre usuario"
              className="mt-2"
              data-testid="input-filter-user"
            />
          </div>

          <div>
            <Label htmlFor="filter-date-from" className="text-xs font-semibold uppercase tracking-wider">
              Fecha Desde
            </Label>
            <Input
              id="filter-date-from"
              type="date"
              className="mt-2"
              data-testid="input-filter-date-from"
            />
          </div>

          <div>
            <Label htmlFor="filter-date-to" className="text-xs font-semibold uppercase tracking-wider">
              Fecha Hasta
            </Label>
            <Input
              id="filter-date-to"
              type="date"
              className="mt-2"
              data-testid="input-filter-date-to"
            />
          </div>
        </div>
        <Button data-testid="button-apply-filters">
          <Search className="h-4 w-4 mr-2" />
          Buscar
        </Button>
      </div>

      <div className="border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Proyecto</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Proceso</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Usuario</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Archivo</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Período</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Fecha Carga</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Estado</TableHead>
              <TableHead className="font-semibold uppercase text-xs tracking-wider">Intentos</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockHistory.map((entry) => (
              <TableRow
                key={entry.id}
                className={`hover-elevate ${entry.attempts > 3 ? "bg-yellow-50 dark:bg-yellow-900/10" : ""}`}
                data-testid={`row-history-${entry.id}`}
              >
                <TableCell className="font-medium">{entry.projectName}</TableCell>
                <TableCell>{entry.processName}</TableCell>
                <TableCell>{entry.user}</TableCell>
                <TableCell className="font-mono text-sm">{entry.fileName}</TableCell>
                <TableCell className="font-mono text-sm">{entry.period}</TableCell>
                <TableCell className="text-muted-foreground text-sm">
                  {format(entry.uploadDate, "dd/MM/yyyy HH:mm")}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusConfig[entry.status].color}>
                    {statusConfig[entry.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={entry.attempts > 3 ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400" : ""}
                  >
                    {entry.attempts}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid={`button-download-${entry.id}`}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
