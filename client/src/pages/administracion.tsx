import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Edit, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const columnDataTypes = ["integer", "float", "text", "date", "datetime", "boolean"];

const expectationsByType: Record<string, string[]> = {
  integer: ["no_nulls", "greater_than_zero", "min_value", "max_value", "range"],
  float: ["no_nulls", "greater_than_zero", "min_value", "max_value", "range", "precision"],
  text: ["no_nulls", "min_length", "max_length", "uppercase", "lowercase", "no_special_chars", "pattern", "email", "alphanumeric"],
  date: ["no_nulls", "format:YYYY-MM-DD", "min_date", "max_date", "future_only", "past_only"],
  datetime: ["no_nulls", "format:YYYY-MM-DD HH:mm", "format:YYYY-MM-DD HH:mm:ss", "min_datetime", "max_datetime"],
  boolean: ["no_nulls", "default_true", "default_false"],
};

interface ColumnDef {
  name: string;
  dataType: string;
  required: boolean;
  validations: string[];
}

export default function Administracion() {
  const [columns, setColumns] = useState<ColumnDef[]>([
    { name: "id", dataType: "integer", required: true, validations: ["no_nulls", "greater_than_zero"] },
  ]);

  const addColumn = () => {
    setColumns([...columns, { name: "", dataType: "text", required: false, validations: [] }]);
  };

  const removeColumn = (index: number) => {
    setColumns(columns.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <div className="border-b pb-6">
        <h1 className="text-3xl font-light mb-2">Administración</h1>
        <p className="text-sm text-muted-foreground">
          Gestión de proyectos, procesos y permisos del sistema
        </p>
      </div>

      <Tabs defaultValue="proyectos" className="space-y-6">
        <TabsList>
          <TabsTrigger value="proyectos" data-testid="tab-proyectos">Proyectos</TabsTrigger>
          <TabsTrigger value="procesos" data-testid="tab-procesos">Procesos</TabsTrigger>
          <TabsTrigger value="permisos" data-testid="tab-permisos">Permisos</TabsTrigger>
        </TabsList>

        <TabsContent value="proyectos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Crear Nuevo Proyecto</CardTitle>
              <CardDescription>Define un nuevo proyecto para agrupar procesos de carga</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="project-name" className="text-xs font-semibold uppercase tracking-wider">
                  Nombre del Proyecto <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="project-name"
                  placeholder="Ej: Importación Datos Clientes"
                  className="mt-2"
                  data-testid="input-project-name"
                />
              </div>

              <div>
                <Label htmlFor="project-description" className="text-xs font-semibold uppercase tracking-wider">
                  Descripción del Proyecto <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="project-description"
                  placeholder="Describe el propósito y alcance del proyecto..."
                  rows={4}
                  className="mt-2"
                  data-testid="input-project-description"
                />
              </div>

              <Button data-testid="button-create-project">
                <Plus className="h-4 w-4 mr-2" />
                Crear Proyecto
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="procesos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Crear Nuevo Proceso</CardTitle>
              <CardDescription>Configura un proceso de carga con sus validaciones y reglas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="process-project" className="text-xs font-semibold uppercase tracking-wider">
                    Proyecto <span className="text-destructive">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="process-project" className="mt-2" data-testid="select-process-project">
                      <SelectValue placeholder="Seleccionar proyecto" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Importación Datos Clientes</SelectItem>
                      <SelectItem value="2">Pipeline Analytics Ventas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="process-name" className="text-xs font-semibold uppercase tracking-wider">
                    Nombre del Proceso <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="process-name"
                    placeholder="Ej: Clientes - Carga Mensual"
                    className="mt-2"
                    data-testid="input-process-name"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="process-description" className="text-xs font-semibold uppercase tracking-wider">
                  Descripción del Proceso <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="process-description"
                  placeholder="Describe qué datos se cargan y con qué propósito..."
                  rows={3}
                  className="mt-2"
                  data-testid="input-process-description"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="file-format" className="text-xs font-semibold uppercase tracking-wider">
                    Formato de Archivo <span className="text-destructive">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="file-format" className="mt-2" data-testid="select-file-format">
                      <SelectValue placeholder="Seleccionar formato" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="txt">TXT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="load-frequency" className="text-xs font-semibold uppercase tracking-wider">
                    Ventana de Carga <span className="text-destructive">*</span>
                  </Label>
                  <Select>
                    <SelectTrigger id="load-frequency" className="mt-2" data-testid="select-load-frequency">
                      <SelectValue placeholder="Seleccionar frecuencia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annual">Anual</SelectItem>
                      <SelectItem value="monthly">Mensual</SelectItem>
                      <SelectItem value="weekly">Semanal</SelectItem>
                      <SelectItem value="on_demand">A Demanda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <Label className="text-xs font-semibold uppercase tracking-wider">
                    Definición de Columnas <span className="text-destructive">*</span>
                  </Label>
                  <Button variant="outline" size="sm" onClick={addColumn} data-testid="button-add-column">
                    <Plus className="h-4 w-4 mr-2" />
                    Añadir Columna
                  </Button>
                </div>

                <div className="border divide-y">
                  {columns.map((column, index) => (
                    <div key={index} className="p-4 space-y-4" data-testid={`column-definition-${index}`}>
                      <div className="flex items-start gap-4">
                        <div className="flex-1 grid grid-cols-3 gap-4">
                          <div>
                            <Label className="text-xs">Nombre</Label>
                            <Input
                              value={column.name}
                              onChange={(e) => {
                                const newColumns = [...columns];
                                newColumns[index].name = e.target.value;
                                setColumns(newColumns);
                              }}
                              placeholder="nombre_columna"
                              className="mt-1"
                              data-testid={`input-column-name-${index}`}
                            />
                          </div>

                          <div>
                            <Label className="text-xs">Tipo de Dato</Label>
                            <Select
                              value={column.dataType}
                              onValueChange={(value) => {
                                const newColumns = [...columns];
                                newColumns[index].dataType = value;
                                setColumns(newColumns);
                              }}
                            >
                              <SelectTrigger className="mt-1" data-testid={`select-column-type-${index}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {columnDataTypes.map((type) => (
                                  <SelectItem key={type} value={type} className="capitalize">
                                    {type}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="flex items-end">
                            <div className="flex items-center space-x-2">
                              <Checkbox
                                id={`required-${index}`}
                                checked={column.required}
                                onCheckedChange={(checked) => {
                                  const newColumns = [...columns];
                                  newColumns[index].required = checked as boolean;
                                  setColumns(newColumns);
                                }}
                                data-testid={`checkbox-column-required-${index}`}
                              />
                              <Label htmlFor={`required-${index}`} className="text-sm">
                                Requerido
                              </Label>
                            </div>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeColumn(index)}
                          disabled={columns.length === 1}
                          data-testid={`button-remove-column-${index}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div>
                        <Label className="text-xs">Validaciones (Expectations)</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className="w-full mt-2 justify-start text-left font-normal"
                              data-testid={`button-select-expectations-${index}`}
                            >
                              {column.validations.length === 0 
                                ? "Seleccionar validaciones..." 
                                : `${column.validations.length} seleccionadas`}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-80 p-0" align="start">
                            <Command>
                              <CommandInput placeholder="Buscar validaciones..." />
                              <CommandList>
                                <CommandEmpty>No se encontraron validaciones.</CommandEmpty>
                                <CommandGroup>
                                  {(expectationsByType[column.dataType] || []).map((expectation) => {
                                    const isSelected = column.validations.includes(expectation);
                                    return (
                                      <CommandItem
                                        key={expectation}
                                        onSelect={() => {
                                          const newColumns = [...columns];
                                          if (isSelected) {
                                            newColumns[index].validations = column.validations.filter(
                                              (v) => v !== expectation
                                            );
                                          } else {
                                            newColumns[index].validations = [
                                              ...column.validations,
                                              expectation,
                                            ];
                                          }
                                          setColumns(newColumns);
                                        }}
                                        data-testid={`expectation-${index}-${expectation}`}
                                      >
                                        <div className={cn(
                                          "mr-2 flex h-4 w-4 items-center justify-center border",
                                          isSelected
                                            ? "bg-primary text-primary-foreground"
                                            : "opacity-50"
                                        )}>
                                          {isSelected && <Check className="h-3 w-3" />}
                                        </div>
                                        <span className="text-sm">{expectation}</span>
                                      </CommandItem>
                                    );
                                  })}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                        {column.validations.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {column.validations.map((validation, vidx) => (
                              <Badge 
                                key={vidx} 
                                variant="outline" 
                                className="text-xs bg-muted/50"
                                data-testid={`selected-expectation-${index}-${vidx}`}
                              >
                                {validation}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="storage-path" className="text-xs font-semibold uppercase tracking-wider">
                    Ruta de Almacenamiento <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="storage-path"
                    placeholder="/dnade/inputs/final/proyecto/proceso"
                    className="mt-2 font-mono text-sm"
                    data-testid="input-storage-path"
                  />
                </div>

                <div>
                  <Label htmlFor="file-naming" className="text-xs font-semibold uppercase tracking-wider">
                    Convención de Nombres <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="file-naming"
                    placeholder="{process}_{period}.{ext}"
                    className="mt-2 font-mono text-sm"
                    data-testid="input-file-naming"
                  />
                </div>
              </div>

              <Button data-testid="button-create-process">
                <Plus className="h-4 w-4 mr-2" />
                Crear Proceso
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permisos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestión de Permisos</CardTitle>
              <CardDescription>Asignar roles a usuarios y grupos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="user-email" className="text-xs font-semibold uppercase tracking-wider">
                    Usuario / Email
                  </Label>
                  <Input
                    id="user-email"
                    placeholder="usuario@empresa.com"
                    className="mt-2"
                    data-testid="input-user-email"
                  />
                </div>

                <div>
                  <Label htmlFor="user-role" className="text-xs font-semibold uppercase tracking-wider">
                    Rol
                  </Label>
                  <Select>
                    <SelectTrigger id="user-role" className="mt-2" data-testid="select-user-role">
                      <SelectValue placeholder="Seleccionar rol" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="uploader">Usuario/Uploader</SelectItem>
                      <SelectItem value="auditor">Auditor/Operaciones</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button data-testid="button-assign-role">Asignar Rol</Button>
                </div>
              </div>

              <div className="border mt-6">
                <div className="bg-muted/50 px-4 py-3 border-b">
                  <h4 className="text-xs font-semibold uppercase tracking-wider">Usuarios Actuales</h4>
                </div>
                <div className="divide-y">
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium">Juan Pérez</p>
                      <p className="text-sm text-muted-foreground">juan.perez@empresa.com</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge>Admin</Badge>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium">María García</p>
                      <p className="text-sm text-muted-foreground">maria.garcia@empresa.com</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">Uploader</Badge>
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
