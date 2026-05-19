import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './screens/Dashboard';
import { CodeSearch } from './screens/CodeSearch';
import { Alerts } from './screens/Alerts';
import { PulseReports } from './screens/PulseReports';
import { Leaderboard } from './screens/Leaderboard';
import { Activity } from './screens/Activity';
import { Deployments } from './screens/Deployments';
import { SecurityScan } from './screens/SecurityScan';
import { Analytics } from './screens/Analytics';
import { GitHubImport } from './screens/GitHubImport';

type ViewType = 'dashboard' | 'code-search' | 'alerts' | 'pulse-reports' | 'leaderboard' | 'activity' | 'deployments' | 'security' | 'analytics' | 'github';

const viewConfig = {
  'dashboard': { title: 'Dashboard', subtitle: '// real-time overview', component: Dashboard },
  'code-search': { title: 'Code Search', subtitle: '// AI-powered search', component: CodeSearch },
  'alerts': { title: 'Alerts', subtitle: '// active notifications', component: Alerts },
  'pulse-reports': { title: 'Pulse Reports', subtitle: '// health analysis', component: PulseReports },
  'analytics': { title: 'Analytics', subtitle: '// code metrics', component: Analytics },
  'security': { title: 'Security Scan', subtitle: '// vulnerability analysis', component: SecurityScan },
  'deployments': { title: 'Deployments', subtitle: '// deploy history', component: Deployments },
  'github': { title: 'GitHub Import', subtitle: '// connect your repo', component: GitHubImport },
  'leaderboard': { title: 'Leaderboard', subtitle: '// top developers', component: Leaderboard },
  'activity': { title: 'Team Activity', subtitle: '// commits & coverage', component: Activity },
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const ViewComponent = viewConfig[currentView].component;

  return (
    <div className="h-screen flex bg-[var(--bg-darkest)]">
      <Sidebar currentView={currentView} onNavigate={(view) => setCurrentView(view as ViewType)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={viewConfig[currentView].title} subtitle={viewConfig[currentView].subtitle} />
        <div className="flex-1 overflow-y-auto">
          <ViewComponent />
        </div>
      </div>
    </div>
  );
}