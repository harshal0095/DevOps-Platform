
import React, { useEffect, useRef } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { Server, Zap, Globe, Clock, ArrowUpRight, Activity } from 'lucide-react';
import { staggerFadeIn } from '../utils/animations';
import { useApp } from '../AppContext';

const data = [
  { name: '00:00', cpu: 32, ram: 45 },
  { name: '04:00', cpu: 28, ram: 42 },
  { name: '08:00', cpu: 45, ram: 55 },
  { name: '12:00', cpu: 85, ram: 78 },
  { name: '16:00', cpu: 65, ram: 60 },
  { name: '20:00', cpu: 48, ram: 52 },
  { name: '23:59', cpu: 38, ram: 48 },
];

const Dashboard: React.FC = () => {
  const { state, triggerDeployment } = useApp();
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    staggerFadeIn(cardRefs.current, 0.1);
  }, []);

  const stats = [
    { label: 'Total Servers', value: state.servers.length.toString(), change: '+0', icon: <Server size={22} />, color: '#4f8cff' },
    { label: 'Uptime', value: '99.98%', change: '+0.01%', icon: <Zap size={22} />, color: '#2dd4bf' },
    { label: 'Deployments', value: state.deployments.length.toString(), change: '+12%', icon: <Globe size={22} />, color: '#fbbf24' },
    { label: 'Avg Latency', value: '42ms', change: '-3ms', icon: <Clock size={22} />, color: '#f87171' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">System Overview</h1>
          <p className="text-sm text-slate-400 mt-1">Environment: <span className="text-[#4f8cff] font-bold">{state.environment}</span></p>
        </div>
        <button 
          onClick={() => triggerDeployment('trinetra-frontend-next', 'main')}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#4f8cff] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all active:scale-95 text-sm font-bold"
        >
          Instant Deploy
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} ref={el => el && (cardRefs.current[idx] = el)} className="p-5 md:p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] hover:border-[#4f8cff]/30 transition-all group relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 md:p-3 rounded-xl bg-[#0b1020] text-slate-100 group-hover:text-[#4f8cff] transition-colors" style={{ color: stat.color }}>{stat.icon}</div>
              <span className={`text-[10px] md:text-xs font-bold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-[#2dd4bf]/10 text-[#2dd4bf]' : 'bg-[#f87171]/10 text-[#f87171]'}`}>{stat.change}</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">{stat.value}</h3>
            <p className="text-xs md:text-sm font-medium text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-5 md:p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] flex flex-col h-[350px] md:h-[400px]">
          <div className="flex items-center justify-between mb-6 shrink-0">
            <h3 className="text-base md:text-lg font-bold text-white flex items-center gap-2"><Activity size={18} className="text-[#4f8cff]" /> Usage</h3>
            <div className="flex gap-4">
               <span className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-400"><span className="w-2 h-2 rounded-full bg-[#4f8cff]"></span> CPU</span>
               <span className="flex items-center gap-1.5 text-[10px] md:text-xs text-slate-400"><span className="w-2 h-2 rounded-full bg-[#2dd4bf]"></span> RAM</span>
            </div>
          </div>
          <div className="flex-1 w-full min-h-[200px] relative">
            <ResponsiveContainer width="100%" height="100%" debounce={50}>
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#252d48" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                <Tooltip contentStyle={{ backgroundColor: '#1b2238', border: '1px solid #252d48', borderRadius: '8px', fontSize: '11px' }} />
                <Area type="monotone" dataKey="cpu" stroke="#4f8cff" fillOpacity={0.1} fill="#4f8cff" strokeWidth={2} />
                <Area type="monotone" dataKey="ram" stroke="#2dd4bf" fillOpacity={0.1} fill="#2dd4bf" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 md:p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] flex flex-col h-[350px] md:h-[400px]">
          <h3 className="text-base md:text-lg font-bold text-white mb-6 shrink-0">Live Logs</h3>
          <div className="flex-1 min-h-0 space-y-4 overflow-y-auto pr-2 font-mono text-[10px] md:text-[11px]">
            {state.logs.slice(0, 10).map((log) => (
              <div key={log.id} className="flex gap-2 leading-relaxed">
                <span className={`font-bold uppercase ${log.level === 'info' ? 'text-[#4f8cff]' : log.level === 'warn' ? 'text-[#fbbf24]' : 'text-[#f87171]'}`}>{log.level}</span>
                <span className="text-slate-400">{log.message}</span>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-2.5 rounded-xl bg-[#12182b] hover:bg-[#0b1020] text-slate-300 text-xs font-bold transition-all flex items-center justify-center gap-2 group shrink-0">
            Open Terminal <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;