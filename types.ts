export interface MetricPoint {
  time: string;
  value: number;
}

export interface Metrics {
  cpu: MetricPoint[];
  networkIn: MetricPoint[];
  requestCount: MetricPoint[];
}

export enum InstanceState {
  Pending = 'pending',
  Running = 'running',
  Terminating = 'terminating',
}

export interface Instance {
  id: string;
  state: InstanceState;
  launchTime: number;
}

export type LogLevel = 'INFO' | 'WARN' | 'CRITICAL' | 'AUTOSCALE';

export interface LogMessage {
  id: number;
  timestamp: string;
  level: LogLevel;
  message: string;
}