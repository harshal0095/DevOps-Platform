
import React from 'react';
import { 
  LayoutDashboard, 
  Server, 
  Rocket, 
  GitBranch, 
  Terminal, 
  Activity, 
  Settings 
} from 'lucide-react';

export const COLORS = {
  primary: '#0b1020',
  secondary: '#12182b',
  card: '#1b2238',
  accent: '#4f8cff',
  success: '#2dd4bf',
  warning: '#fbbf24',
  error: '#f87171',
};

export const NAV_ITEMS = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { label: 'Servers', icon: <Server size={20} />, path: '/servers' },
  { label: 'Deployments', icon: <Rocket size={20} />, path: '/deployments' },
  { label: 'Pipelines', icon: <GitBranch size={20} />, path: '/pipelines' },
  { label: 'Logs', icon: <Terminal size={20} />, path: '/logs' },
  { label: 'Metrics', icon: <Activity size={20} />, path: '/metrics' },
  { label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
];

export const REGIONS = ['US-East (N. Virginia)', 'EU-Central (Frankfurt)', 'US-West (Oregon)', 'AP-Southwest (Singapore)'];
