
import React, { useState, useEffect, useRef } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';
import { Activity, Clock, Server, ArrowUpRight, Filter, Calendar } from 'lucide-react';
import { fadeInUp, staggerFadeIn } from '../utils/animations';

const performanceData = [
  { time: '10:00', latency: 45, requests: 1200 },
  { time: '11:00', latency: 52, requests: 1450 },
  { time: '12:00', latency: 85, requests: 2800 },
  { time: '13:00', latency: 62, requests: 2100 },
  { time: '14:00', latency: 48, requests: 1600 },
  { time: '15:00', latency: 42, requests: 1300 },
  { time: '16:00', latency: 44, requests: 1100 },
];

const errorRateData = [
  { name: '4xx Errors', value: 85, color: '#fbbf24' },
  { name: '5xx Errors', value: 12, color: '#f87171' },
  { name: 'Success', value: 24500, color: '#2dd4bf' },
];

const Metrics: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [timeRange, setTimeRange] = useState('24h');

  useEffect(() => {
    fadeInUp(containerRef.current);
  }, []);

  return (
    <div className="space-y-8 pb-12" ref={containerRef}>
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Performance Metrics</h1>
          <p className="text-slate-400 mt-1">Deep-dive into service health and traffic patterns.</p>
        </div>
        <div className="flex items-center gap-2 bg-[#1b2238] p-1 rounded-xl border border-[#252d48]">
          {['1h', '24h', '7d', '30d'].map((range) => (
            <button 
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${timeRange === range ? 'bg-[#4f8cff] text-white shadow-lg shadow-blue-500/10' : 'text-slate-400 hover:text-white'}`}
            >
              {range}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latency Chart */}
        <div className="p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-8 shrink-0">
            <div>
              <h3 className="text-lg font-bold text-white">API Latency (P95)</h3>
              <p className="text-xs text-slate-400">Average response time across all gateways</p>
            </div>
            <div className="text-right">
               <div className="text-2xl font-bold text-[#4f8cff]">54ms</div>
               <div className="text-[10px] text-[#2dd4bf] font-bold">Stable</div>
            </div>
          </div>
          <div className="flex-1 w-full min-h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%" debounce={50}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#252d48" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} tickFormatter={(val) => `${val}ms`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1b2238', border: '1px solid #252d48', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#4f8cff" 
                  strokeWidth={3} 
                  dot={{ r: 4, strokeWidth: 2, fill: '#0b1020' }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Requests Chart */}
        <div className="p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] flex flex-col h-[400px]">
          <div className="flex items-center justify-between mb-8 shrink-0">
            <div>
              <h3 className="text-lg font-bold text-white">Requests Volume</h3>
              <p className="text-xs text-slate-400">Total incoming requests per hour</p>
            </div>
            <div className="text-right">
               <div className="text-2xl font-bold text-[#2dd4bf]">14.2k</div>
               <div className="text-[10px] text-[#fbbf24] font-bold">+5.2% vs yesterday</div>
            </div>
          </div>
          <div className="flex-1 w-full min-h-[300px] relative">
            <ResponsiveContainer width="100%" height="100%" debounce={50}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#252d48" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1b2238', border: '1px solid #252d48', borderRadius: '12px' }}
                  cursor={{ fill: '#252d48', opacity: 0.4 }}
                />
                <Bar dataKey="requests" fill="#4f8cff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238] flex flex-col">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-slate-400 shrink-0">Error Distribution</h3>
          <div className="flex-1 min-h-[250px] w-full relative">
             <ResponsiveContainer width="100%" height="100%" debounce={50}>
                <PieChart>
                   <Pie
                      data={errorRateData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {errorRateData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                   </Pie>
                   <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2 shrink-0">
             {errorRateData.map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                   <span className="text-xs text-slate-400">{item.name}</span>
                 </div>
                 <span className="text-xs font-bold text-white">{item.value}</span>
               </div>
             ))}
          </div>
        </div>

        <div className="md:col-span-2 p-6 rounded-2xl bg-[#1b2238] border border-[#1b2238]">
          <div className="flex items-center justify-between mb-6 shrink-0">
             <h3 className="text-sm font-bold text-white uppercase tracking-wider text-slate-400">Node Status Breakdown</h3>
             <button className="text-xs text-[#4f8cff] font-bold hover:underline">View All Clusters</button>
          </div>
          <div className="space-y-4">
            {[
              { name: 'kubernetes-cluster-primary', health: 98, region: 'us-east-1', nodes: 12 },
              { name: 'legacy-monolith-hosting', health: 74, region: 'us-west-2', nodes: 4 },
              { name: 'cdn-edge-network-global', health: 100, region: 'global', nodes: 256 },
              { name: 'data-processing-pipeline', health: 42, region: 'eu-central-1', nodes: 8 },
            ].map((node, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#12182b] border border-[#252d48] hover:border-[#4f8cff]/30 transition-colors group">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Server size={18} className="text-slate-500 group-hover:text-[#4f8cff] transition-colors" />
                    <div>
                      <h4 className="text-sm font-bold text-white">{node.name}</h4>
                      <p className="text-[10px] text-slate-500 font-medium uppercase">{node.region} • {node.nodes} Nodes</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold ${node.health > 90 ? 'text-[#2dd4bf]' : node.health > 60 ? 'text-[#fbbf24]' : 'text-[#f87171]'}`}>
                    {node.health}% Health
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#0b1020] rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${node.health > 90 ? 'bg-[#2dd4bf]' : node.health > 60 ? 'bg-[#fbbf24]' : 'bg-[#f87171]'}`}
                    style={{ width: `${node.health}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Metrics;
