import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Frequency = "annual" | "monthly" | "weekly" | "on_demand";

interface PeriodSelectorProps {
  frequency: Frequency;
  value: string;
  onChange: (value: string) => void;
}

export function PeriodSelector({ frequency, value, onChange }: PeriodSelectorProps) {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;
  
  // Get current week number
  const getWeekNumber = (date: Date) => {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };
  const currentWeek = getWeekNumber(new Date());

  if (frequency === "on_demand") {
    return (
      <div>
        <Label className="text-xs font-semibold uppercase tracking-wider">Período</Label>
        <div className="mt-2 px-3 py-2 border bg-muted text-sm">
          A Demanda
        </div>
      </div>
    );
  }

  if (frequency === "annual") {
    return (
      <div>
        <Label htmlFor="period-year" className="text-xs font-semibold uppercase tracking-wider">
          Año <span className="text-destructive">*</span>
        </Label>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger id="period-year" className="mt-2" data-testid="select-period-year">
            <SelectValue placeholder="Seleccionar año" />
          </SelectTrigger>
          <SelectContent>
            {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  if (frequency === "monthly") {
    const [year, month] = value ? value.split('-') : [currentYear.toString(), currentMonth.toString().padStart(2, '0')];
    
    return (
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="period-year" className="text-xs font-semibold uppercase tracking-wider">
            Año <span className="text-destructive">*</span>
          </Label>
          <Select 
            value={year} 
            onValueChange={(y) => onChange(`${y}-${month}`)}
          >
            <SelectTrigger id="period-year" className="mt-2" data-testid="select-period-year">
              <SelectValue placeholder="Año" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="period-month" className="text-xs font-semibold uppercase tracking-wider">
            Mes <span className="text-destructive">*</span>
          </Label>
          <Select 
            value={month} 
            onValueChange={(m) => onChange(`${year}-${m}`)}
          >
            <SelectTrigger id="period-month" className="mt-2" data-testid="select-period-month">
              <SelectValue placeholder="Mes" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <SelectItem key={m} value={m.toString().padStart(2, '0')}>
                  {new Date(2024, m - 1).toLocaleDateString('es-ES', { month: 'long' })}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  }

  if (frequency === "weekly") {
    const [year, week] = value ? value.split('-W') : [currentYear.toString(), currentWeek.toString()];
    
    return (
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="period-year" className="text-xs font-semibold uppercase tracking-wider">
            Año <span className="text-destructive">*</span>
          </Label>
          <Select 
            value={year} 
            onValueChange={(y) => onChange(`${y}-W${week}`)}
          >
            <SelectTrigger id="period-year" className="mt-2" data-testid="select-period-year">
              <SelectValue placeholder="Año" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((y) => (
                <SelectItem key={y} value={y.toString()}>
                  {y}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="period-week" className="text-xs font-semibold uppercase tracking-wider">
            Semana <span className="text-destructive">*</span>
          </Label>
          <Select 
            value={week} 
            onValueChange={(w) => onChange(`${year}-W${w}`)}
          >
            <SelectTrigger id="period-week" className="mt-2" data-testid="select-period-week">
              <SelectValue placeholder="Semana" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 53 }, (_, i) => i + 1).map((w) => (
                <SelectItem key={w} value={w.toString()}>
                  Semana {w}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    );
  }

  // Daily
  return (
    <div>
      <Label htmlFor="period-date" className="text-xs font-semibold uppercase tracking-wider">
        Fecha <span className="text-destructive">*</span>
      </Label>
      <Input
        id="period-date"
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2"
        data-testid="input-period-date"
      />
    </div>
  );
}
