// Container props interface
export interface KPIsContainerProps {
  className?: string;
}

// Individual KPI data structure
export interface KPIData {
  value: string;
  label: string;
}

// Presentational props interface
export interface KPIsUIProps {
  kpis: KPIData[];
  className?: string;
}
