import { useState } from 'react';
import { LayoutDashboard, FileText, Settings, Info } from 'lucide-react';

export function Sidebar() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'docs', icon: FileText, label: 'Documents' },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'about', icon: Info, label: 'About' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-20 bg-[#0c0c0c] border-r border-gray-900/50 flex-col items-center py-8 z-20">
        <div className="flex flex-col gap-8 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  group relative flex items-center justify-center w-12 h-12 rounded-lg
                  transition-all duration-300
                  ${isActive 
                    ? 'bg-[#00ff88]/10 text-[#00ff88] shadow-[0_0_20px_rgba(0,255,136,0.3)]' 
                    : 'text-gray-600 hover:text-[#00eaff] hover:bg-gray-900/50'
                  }
                `}
                title={item.label}
              >
                <Icon className="w-5 h-5" />
                
                {/* Glow effect on hover */}
                {!isActive && (
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_15px_rgba(0,234,255,0.2)]" />
                )}

                {/* Active indicator */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#00ff88] rounded-r-full shadow-[0_0_10px_rgba(0,255,136,0.8)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Logo/Brand at bottom */}
        <div className="mt-auto">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00ff88]/20 to-[#00eaff]/20 flex items-center justify-center border border-gray-900/50">
            <span className="text-[#00ff88] font-mono">◈</span>
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#0c0c0c] border-t border-gray-900/50 z-20">
        <nav className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  flex flex-col items-center justify-center gap-1 flex-1 h-full
                  transition-all duration-300
                  ${isActive 
                    ? 'text-[#00ff88] bg-[#00ff88]/5' 
                    : 'text-gray-600'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
