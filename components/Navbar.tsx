
import React from 'react';
import { Search, Bell, Command, Globe, ChevronDown, Menu } from 'lucide-react';
import { useApp } from '../AppContext';
import { Environment } from '../types';

interface NavbarProps {
  collapsed: boolean;
  toggleMobile: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ collapsed, toggleMobile }) => {
  const { state, dispatch } = useApp();

  const toggleEnv = () => {
    const next: Environment = state.environment === 'Production' ? 'Staging' : state.environment === 'Staging' ? 'Dev' : 'Production';
    dispatch({ type: 'SET_ENV', payload: next });
  };

  return (
    <header 
      className="fixed top-0 right-0 left-0 z-40 bg-[#0b1020]/80 backdrop-blur-md border-b border-[#1b2238] transition-all duration-300 h-16"
      style={{ paddingLeft: window.innerWidth >= 768 ? (collapsed ? '80px' : '260px') : '0' }}
    >
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleMobile}
            className="p-2 md:hidden text-slate-400 hover:text-white hover:bg-[#1b2238] rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>
          
          <div className="hidden lg:flex items-center bg-[#12182b] border border-[#1b2238] rounded-full px-4 py-1.5 gap-3 w-80 group focus-within:border-[#4f8cff]/50 transition-colors">
            <Search size={18} className="text-slate-500 group-focus-within:text-[#4f8cff]" />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-300 placeholder:text-slate-600"
            />
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#1b2238] text-[10px] text-slate-600 font-medium">
              <Command size={10} />
              <span>K</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={toggleEnv}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1b2238]/50 border border-[#1b2238] text-xs font-bold text-slate-400 hover:text-white hover:border-[#4f8cff]/30 transition-all"
          >
            <Globe size={14} className={state.environment === 'Production' ? 'text-[#2dd4bf]' : 'text-[#fbbf24]'} />
            <span className="hidden sm:inline">{state.environment}</span>
            <ChevronDown size={12} className="hidden sm:inline" />
          </button>

          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-400 hover:text-white hover:bg-[#1b2238] rounded-full transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#f87171] rounded-full border-2 border-[#0b1020]"></span>
            </button>
          </div>

          <div className="h-8 w-[1px] bg-[#1b2238] hidden sm:block"></div>

          <div className="flex items-center gap-2 md:gap-3 pl-1 md:pl-2 group cursor-pointer">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-semibold text-white leading-tight whitespace-nowrap">Harshal Panchal</span>
              <span className="text-[11px] text-[#4f8cff] font-medium leading-tight">Admin</span>
            </div>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-xl overflow-hidden border-2 border-[#1b2238] group-hover:border-[#4f8cff]/30 transition-colors">
              <img src="https://picsum.photos/seed/dev/64/64" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
