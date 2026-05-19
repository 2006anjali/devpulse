import { LayoutDashboard, Search, AlertTriangle, FileText, Trophy, Activity, Rocket, Shield, BarChart2, Github } from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  view: string;
  badge?: string;
}

export function Sidebar({ currentView, onNavigate }: { currentView: string; onNavigate: (view: string) => void }) {
  const navItems: NavItem[] = [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', view: 'dashboard' },
    { icon: <Search size={18} />, label: 'Code Search', view: 'code-search' },
    { icon: <AlertTriangle size={18} />, label: 'Alerts', view: 'alerts', badge: '3' },
    { icon: <FileText size={18} />, label: 'Pulse Reports', view: 'pulse-reports' },
    { icon: <BarChart2 size={18} />, label: 'Analytics', view: 'analytics' },
    { icon: <Shield size={18} />, label: 'Security Scan', view: 'security' },
    { icon: <Rocket size={18} />, label: 'Deployments', view: 'deployments' },
    { icon: <Github size={18} />, label: 'GitHub Import', view: 'github' },
    { icon: <Trophy size={18} />, label: 'Leaderboard', view: 'leaderboard' },
    { icon: <Activity size={18} />, label: 'Team Activity', view: 'activity' },
  ];

  return (
    <div className="w-[220px] h-screen bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] flex flex-col">
      <div className="p-6">
        <div style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold text-lg">DevPulse</div>
        <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-[10px] mt-1 tracking-wide">AI CODEBASE INTELLIGENCE</div>
      </div>

      <nav className="flex-1 px-3 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => onNavigate(item.view)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${
              currentView === item.view
                ? 'bg-[#00FF88]/10 text-[#00FF88]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
            }`}
          >
            {item.icon}
            <span className="flex-1 text-left text-sm">{item.label}</span>
            {item.badge && (
              <span style={{ fontFamily: 'var(--font-code)' }} className="bg-[#00FF88] text-[#080C10] px-1.5 py-0.5 rounded text-[10px] font-semibold">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
        <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">MongoDB connected</span>
      </div>
    </div>
  );
}