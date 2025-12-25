
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Status, Server, Deployment, PipelineRun, LogEntry, UserSettings, Environment } from './types';

interface AppState {
  environment: Environment;
  servers: Server[];
  deployments: Deployment[];
  pipelines: PipelineRun[];
  logs: LogEntry[];
  settings: UserSettings;
}

type AppAction =
  | { type: 'SET_ENV'; payload: Environment }
  | { type: 'UPDATE_SERVER'; payload: { id: string; status: Status } }
  | { type: 'TICK_METRICS' }
  | { type: 'ADD_DEPLOYMENT'; payload: Deployment }
  | { type: 'UPDATE_DEPLOYMENT'; payload: Partial<Deployment> & { id: string } }
  | { type: 'ADD_LOG'; payload: LogEntry }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<UserSettings> }
  | { type: 'UPDATE_PIPELINE'; payload: PipelineRun };

const initialState: AppState = {
  environment: 'Production',
  servers: [
    { id: 'srv-001', name: 'api-cluster-01', status: Status.RUNNING, cpu: 42, ram: 65, region: 'US-East (Virginia)', env: 'Production', ip: '10.0.4.12' },
    { id: 'srv-002', name: 'db-primary-replica', status: Status.RUNNING, cpu: 15, ram: 82, region: 'EU-Central (Frankfurt)', env: 'Production', ip: '10.0.1.55' },
    { id: 'srv-003', name: 'worker-node-pool-a', status: Status.RUNNING, cpu: 88, ram: 44, region: 'US-West (Oregon)', env: 'Production', ip: '192.168.1.101' },
    { id: 'srv-004', name: 'auth-edge-proxy', status: Status.STOPPED, cpu: 0, ram: 0, region: 'Global Edge', env: 'Staging', ip: '142.12.1.9' },
  ],
  deployments: [
    { id: 'dep-9281', repo: 'trinetra-frontend-next', branch: 'main', status: Status.SUCCESS, time: '12 mins ago', commit: 'Initial production rollout v2.0', author: 'Harshal Panchal', env: 'Production', progress: 100 },
  ],
  pipelines: [
    {
      id: 'pipe-749',
      name: 'Frontend Main Build',
      branch: 'main',
      author: 'Harshal Panchal',
      status: Status.SUCCESS,
      startedAt: '2 mins ago',
      steps: [
        { name: 'Checkout', status: Status.SUCCESS, duration: '12s' },
        { name: 'Lint & Test', status: Status.SUCCESS, duration: '1m 42s' },
        { name: 'Build Assets', status: Status.SUCCESS, duration: '2m 10s' },
        { name: 'Deploy Vercel', status: Status.SUCCESS, duration: '45s' },
      ],
    }
  ],
  logs: [],
  settings: {
    theme: 'dark',
    notifications: { email: true, push: false, critical: true },
    githubConnected: true
  }
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_ENV':
      return { ...state, environment: action.payload };
    case 'UPDATE_SERVER':
      return {
        ...state,
        servers: state.servers.map(s => 
          s.id === action.payload.id ? { ...s, status: action.payload.status, cpu: action.payload.status === Status.STOPPED ? 0 : s.cpu, ram: action.payload.status === Status.STOPPED ? 0 : s.ram } : s
        )
      };
    case 'TICK_METRICS':
      return {
        ...state,
        servers: state.servers.map(s => {
          if (s.status !== Status.RUNNING) return s;
          // Add jitter to metrics
          const jitter = (range: number) => Math.floor(Math.random() * range) - range / 2;
          const nextCpu = Math.min(100, Math.max(5, s.cpu + jitter(10)));
          const nextRam = Math.min(100, Math.max(10, s.ram + jitter(4)));
          return { ...s, cpu: nextCpu, ram: nextRam };
        })
      };
    case 'ADD_DEPLOYMENT':
      return { ...state, deployments: [action.payload, ...state.deployments] };
    case 'UPDATE_DEPLOYMENT':
      return {
        ...state,
        deployments: state.deployments.map(d => d.id === action.payload.id ? { ...d, ...action.payload } : d)
      };
    case 'ADD_LOG':
      return { ...state, logs: [action.payload, ...state.logs].slice(0, 100) };
    case 'UPDATE_PIPELINE':
      const exists = state.pipelines.find(p => p.id === action.payload.id);
      return {
        ...state,
        pipelines: exists 
          ? state.pipelines.map(p => p.id === action.payload.id ? action.payload : p)
          : [action.payload, ...state.pipelines]
      };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  triggerDeployment: (repo: string, branch: string) => void;
  runPipeline: (id: string) => void;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Simulated live metrics & logs
  useEffect(() => {
    const logInterval = setInterval(() => {
      const logPool = [
        "GET /api/v1/user 200 OK",
        "Worker thread #4 started successfully",
        "Database connection spike detected: 85% capacity",
        "Cache invalidated for tenant_id: 8493",
        "Incoming request from 192.168.1.45"
      ];
      const levelPool: ('info' | 'warn' | 'error')[] = ['info', 'info', 'warn', 'info', 'error'];
      const idx = Math.floor(Math.random() * logPool.length);
      
      dispatch({
        type: 'ADD_LOG',
        payload: {
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toLocaleTimeString(),
          level: levelPool[idx],
          message: logPool[idx],
          service: 'gateway-api'
        }
      });
    }, 4000);

    const metricsInterval = setInterval(() => {
      dispatch({ type: 'TICK_METRICS' });
    }, 2500);

    return () => {
      clearInterval(logInterval);
      clearInterval(metricsInterval);
    };
  }, []);

  const triggerDeployment = (repo: string, branch: string) => {
    const newDep: Deployment = {
      id: `dep-${Math.floor(Math.random() * 10000)}`,
      repo,
      branch,
      status: Status.QUEUED,
      time: 'Just now',
      commit: 'Automated deployment trigger',
      author: 'Harshal Panchal',
      env: state.environment,
      progress: 0
    };
    dispatch({ type: 'ADD_DEPLOYMENT', payload: newDep });

    // Progression simulation
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      if (progress <= 40) {
        dispatch({ type: 'UPDATE_DEPLOYMENT', payload: { id: newDep.id, status: Status.BUILDING, progress } });
      } else if (progress <= 80) {
        dispatch({ type: 'UPDATE_DEPLOYMENT', payload: { id: newDep.id, status: Status.DEPLOYING, progress } });
      } else if (progress >= 100) {
        dispatch({ type: 'UPDATE_DEPLOYMENT', payload: { id: newDep.id, status: Status.SUCCESS, progress: 100 } });
        clearInterval(interval);
      }
    }, 2000);
  };

  const runPipeline = (id: string) => {
    const pipe = state.pipelines.find(p => p.id === id);
    if (!pipe) return;

    const runningPipe = { ...pipe, status: Status.BUILDING, steps: pipe.steps.map(s => ({ ...s, status: Status.PENDING })) };
    dispatch({ type: 'UPDATE_PIPELINE', payload: runningPipe });

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < runningPipe.steps.length) {
        const updatedSteps = [...runningPipe.steps];
        updatedSteps[stepIdx] = { ...updatedSteps[stepIdx], status: Status.SUCCESS };
        stepIdx++;
        dispatch({ type: 'UPDATE_PIPELINE', payload: { ...runningPipe, steps: updatedSteps } });
      } else {
        dispatch({ type: 'UPDATE_PIPELINE', payload: { ...runningPipe, status: Status.SUCCESS, steps: runningPipe.steps.map(s => ({ ...s, status: Status.SUCCESS })) } });
        clearInterval(interval);
      }
    }, 1500);
  };

  return (
    <AppContext.Provider value={{ state, dispatch, triggerDeployment, runPipeline }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};