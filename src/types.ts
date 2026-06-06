export type QFComponentType = 'kpi-cards' | 'performance-chart' | 'datagrid' | 'sys-logs' | 'realtime-meters';

export interface QFWidget {
  id: string;
  type: QFComponentType;
  title: string;
  w: number; // grid span width
  h: number; // grid height units
  config: {
    refreshInterval: number; // in ms
    metricType: 'financial' | 'telemetry' | 'traffic';
    showDetails: boolean;
  };
}

export interface QFRoute {
  path: string;
  fileName: string;
  title: string;
  description: string;
  widgets: QFWidget[];
}

export interface MetricStream {
  timestamp: string;
  revenue: number;
  users: number;
  cpu: number;
  ram: number;
  loadTime: number;
  requests: number;
}

export interface OptimizationFlags {
  workerChart: boolean;
  progressiveHydration: boolean;
  virtualScroll: boolean;
  stateZustand: boolean;
  assetPreload: boolean;
}

export interface PerformanceStats {
  bundleSizeKb: number;
  bundleSizeNextKb: number;
  hydrationMs: number;
  hydrationMsNext: number;
  paintTimeMs: number;
  paintTimeMsNext: number;
  interactiveMs: number;
  interactiveMsNext: number;
  clsScore: number;
  clsScoreNext: number;
  mainThreadBlockingMs: number;
  mainThreadBlockingMsNext: number;
}
