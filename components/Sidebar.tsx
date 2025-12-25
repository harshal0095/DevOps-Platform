
import React, { useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Zap, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { sidebarTransition } from '../utils/animations';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  toggle: () => void;
  closeMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, mobileOpen, toggle, closeMobile }) => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only apply GSAP transition logic for desktop
    if (window.innerWidth >= 768) {
      sidebarTransition(sidebarRef.current, collapsed);
    }
  }, [collapsed]);

  return (
    <aside 
      ref={sidebarRef}
      className={`
        fixed inset-y-0 left-0 z-[60] bg-[#12182b] border-r border-[#1b2238] 
        flex flex-col transition-transform duration-300 md:translate-x-0 md:relative
        ${mobileOpen ? 'translate-x-0 w-[260px]' : '-translate-x-full w-[260px] md:w-auto'}
      `}
    >
      <div className="h-16 flex items-center justify-between px-6 border-b border-[#1b2238] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#4f8cff] flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Zap size={20} fill="currentColor" />
          </div>
          {(!collapsed || mobileOpen) && (
            <span className="font-bold text-xl tracking-tight text-white whitespace-nowrap">Trinetra</span>
          )}
        </div>
        <button className="md:hidden p-2 text-slate-400 hover:text-white" onClick={closeMobile}>
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-[#4f8cff]/10 text-[#4f8cff] shadow-sm' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-[#1b2238]'}
            `}
          >
            <span className="shrink-0 transition-transform duration-200 group-hover:scale-110">
              {item.icon}
            </span>
            {(!collapsed || mobileOpen) && (
              <span className="font-medium text-[15px] whitespace-nowrap">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[#1b2238] hidden md:block">
        <button 
          onClick={toggle}
          className="w-full flex items-center justify-center p-2 rounded-lg text-slate-400 hover:bg-[#1b2238] hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;