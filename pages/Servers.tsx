
import React, { useEffect, useRef, useState } from 'react';
import { MoreHorizontal, Power, RotateCcw, Activity, Globe, Terminal, Search, SlidersHorizontal } from 'lucide-react';
import { staggerFadeIn } from '../utils/animations';
import { Status, Environment } from '../types';
import { useApp } from '../AppContext';

const Servers: React.FC = () => {
  const { state, dispatch } = useApp();
  const cardRefs = useRef<HTMLDivElement[]>([]);
  const [search, setSearch] = useState('');
  const [filterEnv, setFilterEnv] = useState<Environment | 'All'>('All');

  useEffect(() => {
    staggerFadeIn(cardRefs.current, 0.05);
  }, [state.servers.length]);

  const filteredServers = state.servers.filter(s => 
    (filterEnv === 'All' || s.env === filterEnv) &&
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleServer = (id: string, currentStatus: Status) => {
    const nextStatus = currentStatus === Status.RUNNING ? Status.STOPPED : Status.RUNNING;
    dispatch({ type: 'UPDATE_SERVER', payload: { id, status: nextStatus } });
  };

  const restartServer = (id: string) => {
    dispatch({ type: 'UPDATE_SERVER', payload: { id, status: Status.PENDING } });
    setTimeout(() => {
      dispatch({ type: 'UPDATE_SERVER', payload: { id, status: Status.RUNNING } });
    }, 2000);
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Compute Instances</h1>
          <p className="text-sm text-slate-400 mt-1">Managing {filteredServers.length} resources in <span className="text-[#4f8cff]">{state.environment}</span>.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
           <div className="bg-[#12182b] border border-[#1b2238] rounded-xl px-4 py-2 flex items-center gap-3 flex-1">
             <Search size={18} className="text-slate-500 shrink-0" />
             <input 
               type="text" 
               placeholder="Search servers..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="bg-transparent border-none outline-none text-sm text-white w-full"
             />
           </div>
           <div className="flex items-center gap-2">
             <div className="p-2.5 rounded-xl bg-[#12182b] border border-[#1b2238] text-slate-500 lg:hidden shrink-0">
               <SlidersHorizontal size={18} />
             </div>
             <select 
               value={filterEnv}
               onChange={(e) => setFilterEnv(e.target.value as any)}
               className="bg-[#12182b] border border-[#1b2238] rounded-xl px-4 py-2.5 text-sm text-slate-300 outline-none cursor-pointer flex-1 sm:flex-none sm:w-32"
             >
               <option value="All">All Env</option>
               <option value="Production">Prod</option>
               <option value="Staging">Staging</option>
               <option value="Dev">Dev</option>
             </select>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {filteredServers.map((server, i) => (
          <div key={server.id} ref={el => el && (cardRefs.current[i] = el)} className="group bg-[#1b2238] border border-[#1b2238] hover:border-[#4f8cff]/30 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg">
            <div className="p-5 md:p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center border transition-all ${server.status === Status.RUNNING ? 'bg-[#2dd4bf]/10 border-[#2dd4bf]/20 text-[#2dd4bf]' : server.status === Status.PENDING ? 'bg-[#fbbf24]/10 border-[#fbbf24]/20 text-[#fbbf24] animate-pulse' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
                    <Activity size={20} className="md:size-[24px]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#4f8cff] transition-colors truncate">{server.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-wider font-bold text-slate-500">{server.id}</span>
                      <span className={`text-[9px] md:text-[11px] font-bold px-1.5 py-0.5 rounded-md ${server.env === 'Production' ? 'bg-[#4f8cff]/10 text-[#4f8cff]' : 'bg-slate-800 text-slate-400'}`}>{server.env}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#0b1020] text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
                  <span className={`w-1.5 h-1.5 rounded-full ${server.status === Status.RUNNING ? 'bg-[#2dd4bf]' : server.status === Status.PENDING ? 'bg-[#fbbf24]' : 'bg-[#f87171]'}`} />
                  {server.status}
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between text-[11px] md:text-xs text-slate-400">
                  <div className="flex items-center gap-1.5 min-w-0"><Globe size={14} className="text-[#4f8cff] shrink-0" /><span className="truncate">{server.region}</span></div>
                  <span className="font-mono ml-2 shrink-0">{server.ip}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] md:text-xs font-medium"><span className="text-slate-400">CPU Usage</span><span className="text-slate-200">{server.cpu}%</span></div>
                  <div className="h-1.5 w-full bg-[#0b1020] rounded-full overflow-hidden">
                    <div className="h-full transition-all duration-[2000ms] bg-[#4f8cff]" style={{ width: `${server.cpu}%` }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] md:text-xs font-medium"><span className="text-slate-400">RAM Usage</span><span className="text-slate-200">{server.ram}%</span></div>
                  <div className="h-1.5 w-full bg-[#0b1020] rounded-full overflow-hidden">
                    <div className="h-full transition-all duration-[2000ms] bg-[#2dd4bf]" style={{ width: `${server.ram}%` }} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-[#252d48]">
                <button onClick={() => restartServer(server.id)} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#12182b] hover:bg-slate-900 text-white text-xs font-bold transition-all active:scale-95">
                   <RotateCcw size={14} /> Restart
                </button>
                <button onClick={() => toggleServer(server.id, server.status)} className={`p-2.5 rounded-xl border transition-all active:scale-95 ${server.status === Status.RUNNING ? 'border-[#f87171]/20 text-[#f87171] hover:bg-[#f87171]/10' : 'border-[#2dd4bf]/20 text-[#2dd4bf] hover:bg-[#2dd4bf]/10'}`}>
                   <Power size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Servers;
