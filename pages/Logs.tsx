
import React, { useState, useEffect, useRef } from 'react';
import { Search, Download, Terminal, Play, Pause, ChevronDown } from 'lucide-react';
import { useApp } from '../AppContext';

const Logs: React.FC = () => {
  const { state } = useApp();
  const [isPaused, setIsPaused] = useState(false);
  const [filter, setFilter] = useState<'all' | 'info' | 'warn' | 'error'>('all');
  const [search, setSearch] = useState('');
  const logEndRef = useRef<HTMLDivElement>(null);

  const displayedLogs = state.logs
    .filter(l => (filter === 'all' || l.level === filter))
    .filter(l => l.message.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => {
    if (!isPaused) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state.logs, isPaused]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3"><Terminal size={28} className="text-[#4f8cff]" /> Real-time Logs</h1>
          <p className="text-slate-400 mt-1">Streaming aggregate logs for <span className="text-[#4f8cff]">{state.environment}</span>.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsPaused(!isPaused)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-bold transition-all ${isPaused ? 'bg-[#2dd4bf] text-[#0b1020] border-[#2dd4bf]' : 'bg-[#1b2238] text-white border-[#1b2238] hover:bg-[#252d48]'}`}
          >
            {isPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </header>

      <div className="bg-[#1b2238] p-4 rounded-2xl flex flex-wrap gap-4 border border-[#1b2238]">
        <div className="flex-1 min-w-[200px] flex items-center bg-[#0b1020] border border-[#252d48] rounded-xl px-4 py-2 gap-3 group focus-within:border-[#4f8cff]/50 transition-colors">
          <Search size={18} className="text-slate-500 group-focus-within:text-[#4f8cff]" />
          <input 
            type="text" 
            placeholder="Search keywords..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-sm w-full text-slate-300 placeholder:text-slate-600"
          />
        </div>
        <div className="flex items-center gap-2">
           <select 
             value={filter}
             onChange={(e) => setFilter(e.target.value as any)}
             className="px-4 py-2 rounded-xl bg-[#0b1020] border border-[#252d48] text-slate-300 text-xs font-bold outline-none cursor-pointer"
           >
             <option value="all">All Levels</option>
             <option value="info">Info</option>
             <option value="warn">Warning</option>
             <option value="error">Error</option>
           </select>
        </div>
      </div>

      <div className="flex-1 bg-[#0b1020] rounded-2xl border border-[#1b2238] overflow-hidden flex flex-col shadow-2xl">
        <div className="flex items-center gap-2 px-6 py-3 border-b border-[#1b2238] bg-[#12182b]">
           <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#f87171]"></div><div className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]"></div><div className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf]"></div></div>
           <span className="text-[11px] font-bold text-slate-500 ml-2 uppercase tracking-widest">Aggregate Console {isPaused && '(Paused)'}</span>
        </div>
        <div className="flex-1 overflow-y-auto p-6 font-mono text-[13px] leading-relaxed">
          {displayedLogs.map((log) => (
            <div key={log.id} className="flex gap-4 py-0.5 hover:bg-[#1b2238]/20 transition-colors rounded px-2 -mx-2">
               <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
               <span className={`font-bold uppercase w-12 ${log.level === 'info' ? 'text-[#4f8cff]' : log.level === 'warn' ? 'text-[#fbbf24]' : 'text-[#f87171]'}`}>{log.level}</span>
               <span className="text-slate-300">{log.message}</span>
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>
    </div>
  );
};

export default Logs;
