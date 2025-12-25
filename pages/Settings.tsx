
import React, { useState } from 'react';
// Added RefreshCw to the lucide-react imports
import { User, Bell, Shield, CreditCard, Key, Save, Check, Github, RefreshCw } from 'lucide-react';
import { useApp } from '../AppContext';

const Settings: React.FC = () => {
  const { state, dispatch } = useApp();
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: <User size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'api', label: 'API Keys', icon: <Key size={18} /> },
  ];

  const toggleNotif = (key: keyof typeof state.settings.notifications) => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: {
        notifications: {
          ...state.settings.notifications,
          [key]: !state.settings.notifications[key]
        }
      }
    });
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-bold text-white">Project Settings</h1>
        <p className="text-slate-400 mt-1">Manage platform preferences and security defaults.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all
                  ${activeTab === tab.id ? 'bg-[#4f8cff]/10 text-[#4f8cff] border border-[#4f8cff]/20' : 'text-slate-400 hover:text-slate-100 hover:bg-[#1b2238] border border-transparent'}`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex-1 space-y-6">
          <div className="bg-[#1b2238] border border-[#1b2238] rounded-2xl p-8 space-y-8 shadow-xl">
            {activeTab === 'general' && (
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-[#252d48] pb-4">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                    <input type="text" defaultValue="Harshal Panchal" className="w-full bg-[#0b1020] border border-[#252d48] rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-[#4f8cff]/50 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Organization</label>
                    <input type="text" defaultValue="Trinetra Systems Inc." className="w-full bg-[#0b1020] border border-[#252d48] rounded-xl px-4 py-2.5 text-sm text-slate-200 outline-none focus:border-[#4f8cff]/50 transition-colors" />
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'notifications' && (
              <section className="space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-[#252d48] pb-4">Notification Toggles</h3>
                <div className="space-y-4">
                  {(Object.keys(state.settings.notifications) as Array<keyof typeof state.settings.notifications>).map(key => (
                    <div key={key} className="flex items-center justify-between p-4 rounded-xl bg-[#12182b] border border-[#252d48]">
                      <div>
                        <h4 className="text-sm font-bold text-white capitalize">{key} Alerts</h4>
                        <p className="text-xs text-slate-500">Enable automated updates for {key} events.</p>
                      </div>
                      <button 
                        onClick={() => toggleNotif(key)}
                        className={`w-11 h-6 rounded-full relative transition-all ${state.settings.notifications[key] ? 'bg-[#4f8cff]' : 'bg-slate-700'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${state.settings.notifications[key] ? 'right-1' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="flex justify-end pt-4 gap-4">
               <button onClick={handleSave} className="px-8 py-2.5 rounded-xl bg-[#4f8cff] text-white font-bold hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2">
                 {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
                 {saving ? 'Saving...' : 'Save Changes'}
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;