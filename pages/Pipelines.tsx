
import React from 'react';
import { GitPullRequest, Settings, CheckCircle2, XCircle, Clock, RefreshCw } from 'lucide-react';
import { Status } from '../types';
import { useApp } from '../AppContext';

const Pipelines: React.FC = () => {
  const { state, runPipeline } = useApp();

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">CI/CD Pipelines</h1>
          <p className="text-slate-400 mt-1">Automate deployment workflows for <span className="text-[#4f8cff]">{state.environment}</span>.</p>
        </div>
      </header>

      <div className="space-y-6">
        {state.pipelines.map((pipe) => (
          <div key={pipe.id} className="bg-[#1b2238] border border-[#1b2238] rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6 border-b border-[#252d48] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${pipe.status === Status.BUILDING ? 'bg-[#4f8cff]/10 text-[#4f8cff]' : pipe.status === Status.FAILED ? 'bg-[#f87171]/10 text-[#f87171]' : 'bg-[#2dd4bf]/10 text-[#2dd4bf]'}`}>
                   {pipe.status === Status.BUILDING ? <RefreshCw size={24} className="animate-spin" /> : pipe.status === Status.FAILED ? <XCircle size={24} /> : <CheckCircle2 size={24} />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{pipe.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1.5 text-xs text-slate-400"><GitPullRequest size={12} className="text-[#4f8cff]" /> {pipe.branch}</span>
                    <span className="text-xs text-slate-500 font-medium">Started {pipe.startedAt}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => runPipeline(pipe.id)}
                className="px-4 py-2 rounded-lg bg-[#4f8cff] text-white text-xs font-bold hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-blue-500/10 flex items-center gap-2"
              >
                <RefreshCw size={14} /> Rerun Pipeline
              </button>
            </div>

            <div className="p-8 bg-[#12182b]/30">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative">
                <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-[#252d48] -translate-y-1/2 z-0" />
                {pipe.steps.map((step, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center group">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 border-[#12182b] shadow-xl transition-all duration-300 group-hover:scale-110 
                      ${step.status === Status.SUCCESS ? 'bg-[#2dd4bf] text-[#0b1020]' : step.status === Status.BUILDING ? 'bg-[#4f8cff] text-white animate-pulse' : 'bg-[#1b2238] text-slate-500'}`}>
                      {step.status === Status.SUCCESS ? <CheckCircle2 size={24} /> : step.status === Status.BUILDING ? <RefreshCw size={24} className="animate-spin" /> : <Clock size={24} />}
                    </div>
                    <div className="mt-4 text-center">
                      <p className="text-sm font-bold text-white">{step.name}</p>
                      <p className="text-[11px] font-medium text-slate-500">{step.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pipelines;
