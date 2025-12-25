
import React, { useState } from 'react';
import { GitCommit, ExternalLink, Clock, CheckCircle2, XCircle, RefreshCw, Filter, MoreVertical } from 'lucide-react';
import { Status } from '../types';
import { useApp } from '../AppContext';

const Deployments: React.FC = () => {
  const { state, triggerDeployment } = useApp();
  const [filterEnv, setFilterEnv] = useState<string>('All');

  const filtered = state.deployments.filter(d => filterEnv === 'All' || d.env === filterEnv);

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Deployments</h1>
          <p className="text-sm text-slate-400 mt-1">Real-time build status for <span className="text-[#4f8cff]">{state.environment}</span>.</p>
        </div>
        <button 
          onClick={() => triggerDeployment('trinetra-core-api', 'develop')}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#4f8cff] text-white shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all active:scale-95 text-sm font-bold"
        >
          New Deployment
        </button>
      </header>

      <div className="bg-[#1b2238] border border-[#1b2238] rounded-2xl overflow-hidden shadow-xl relative">
        {/* Mobile Horizontal Scroll Cue */}
        <div className="lg:hidden absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-[#1b2238] to-transparent pointer-events-none z-10" />
        
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#12182b] border-b border-[#252d48]">
                <th className="px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">Project / Commit</th>
                <th className="px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider">Environment</th>
                <th className="px-6 py-4 text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252d48]">
              {filtered.map((dep) => (
                <tr key={dep.id} className="group hover:bg-[#12182b]/50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-[#0b1020] text-[#4f8cff] mt-1 shrink-0"><GitCommit size={18} /></div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{dep.repo}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">{dep.commit}</p>
                        <div className="flex items-center gap-2 mt-1.5 font-mono text-[10px] text-slate-500">
                          <Clock size={10} /> {dep.time} • <span className="text-[#4f8cff]">{dep.branch}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-2 w-32">
                      <div className={`flex items-center gap-2 text-[11px] font-bold ${dep.status === Status.SUCCESS ? 'text-[#2dd4bf]' : dep.status === Status.FAILED ? 'text-[#f87171]' : 'text-[#4f8cff]'}`}>
                        {dep.status === Status.SUCCESS ? <CheckCircle2 size={12} /> : dep.status === Status.FAILED ? <XCircle size={12} /> : <RefreshCw size={12} className="animate-spin" />}
                        {dep.status}
                      </div>
                      {(dep.status === Status.BUILDING || dep.status === Status.DEPLOYING) && (
                        <div className="h-1 w-full bg-[#0b1020] rounded-full overflow-hidden">
                          <div className="h-full bg-[#4f8cff] transition-all duration-500" style={{ width: `${dep.progress}%` }} />
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${dep.env === 'Production' ? 'bg-[#4f8cff]/10 text-[#4f8cff]' : 'bg-slate-800 text-slate-400'}`}>{dep.env}</span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 rounded-lg text-slate-500 hover:text-white transition-colors"><ExternalLink size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Deployments;