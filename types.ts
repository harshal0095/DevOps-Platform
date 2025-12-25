
export enum Status {
  RUNNING = 'Running',
  STOPPED = 'Stopped',
  PENDING = 'Pending',
  FAILED = 'Failed',
  SUCCESS = 'Success',
  BUILDING = 'Building',
  QUEUED = 'Queued',
  DEPLOYING = 'Deploying'
}

export type Environment = 'Production' | 'Staging' | 'Dev';

export interface MetricPoint {
  time: string;
  cpu: number;
  ram: number;
  network: number;
}

export interface Server {
  id: string;
  name: string;
  status: Status;
  cpu: number;
  ram: number;
  region: string;
  env: Environment;
  ip: string;
}

export interface Deployment {
  id: string;
  repo: string;
  branch: string;
  status: Status;
  time: string;
  commit: string;
  author: string;
  env: Environment;
  progress: number;
}

export interface PipelineRun {
  id: string;
  name: string;
  branch: string;
  author: string;
  status: Status;
  startedAt: string;
  steps: {
    name: string;
    status: Status;
    duration: string;
  }[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  service: string;
}

export interface UserSettings {
  theme: 'dark' | 'light';
  notifications: {
    email: boolean;
    push: boolean;
    critical: boolean;
  };
  githubConnected: boolean;
}
