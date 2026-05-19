import { useEffect, useState } from 'react';
import { GitCommit, Shield, Package } from 'lucide-react';

const API = 'http://127.0.0.1:8000';

export function Activity() {
  const [data, setData] = useState({
    commits: [
      { user: 'alice_dev', message: 'Fix auth middleware', time: '10 min ago', files: 3 },
      { user: 'bob_coder', message: 'Add payment validation', time: '1 hour ago', files: 5 },
      { user: 'carol_eng', message: 'Update DB schema', time: '3 hours ago', files: 2 },
      { user: 'you', message: 'Initial setup', time: '1 day ago', files: 8 },
    ],
    coverage: { overall: 67, auth: 82, payments: 45, database: 71, utils: 88 },
    dependencies: [
      { name: 'fastapi', version: '0.115', status: 'up-to-date' },
      { name: 'pymongo', version: '4.6', status: 'up-to-date' },
      { name: 'numpy', version: '1.24', status: 'outdated' },
      { name: 'scikit-learn', version: '1.3', status: 'up-to-date' },
    ]
  });

  useEffect(() => {
    fetch(`${API}/activity`)
      .then(r => r.json())
      .then(d => setData(d))
      .catch(() => {});
  }, []);

  const coverageColor = (val: number) => {
    if (val >= 80) return '#00FF88';
    if (val >= 60) return '#FFB347';
    return '#FF6B6B';
  };

  const statusBg = (status: string) => status === 'up-to-date' ? '#00FF8810' : '#FFB34710';
  const statusBorder = (status: string) => status === 'up-to-date' ? '#00FF8840' : '#FFB34740';
  const statusText = (status: string) => status === 'up-to-date' ? '#00FF88' : '#FFB347';

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">

      {/* Commits */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-[var(--border-color)]">
          <GitCommit size={18} className="text-[#00FF88]" />
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Recent Commits</h3>
        </div>
        {data.commits.map((commit, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-[var(--border-color)] hover:bg-[var(--bg-elevated)] transition-colors">
            <div className="w-8 h-8 rounded-full bg-[#00FF88]/20 border border-[#00FF88]/30 flex items-center justify-center">
              <span style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs font-bold">{commit.user[0].toUpperCase()}</span>
            </div>
            <div className="flex-1">
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm">{commit.message}</div>
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mt-1">{commit.user} · {commit.files} files changed</div>
            </div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{commit.time}</div>
          </div>
        ))}
      </div>

      {/* Coverage + Dependencies */}
      <div className="grid grid-cols-2 gap-6">

        {/* Code Coverage */}
        <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-[var(--border-color)]">
            <Shield size={18} className="text-[#4DABF7]" />
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Code Coverage</h3>
            <span style={{ fontFamily: 'var(--font-code)' }} className="ml-auto text-[#00FF88] font-bold">{data.coverage.overall}%</span>
          </div>
          <div className="p-4 space-y-4">
            {Object.entries(data.coverage).filter(([k]) => k !== 'overall').map(([module, val], i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-xs">{module}</span>
                  <span style={{ fontFamily: 'var(--font-code)', color: coverageColor(val as number) }} className="text-xs font-bold">{val}%</span>
                </div>
                <div className="w-full h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${val}%`, backgroundColor: coverageColor(val as number) }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dependencies */}
        <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
          <div className="flex items-center gap-3 p-4 border-b border-[var(--border-color)]">
            <Package size={18} className="text-[#FFB347]" />
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Dependencies</h3>
          </div>
          <div className="p-4 space-y-3">
            {data.dependencies.map((dep, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-[var(--bg-elevated)] rounded-lg border border-[var(--border-color)]">
                <div>
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm font-bold">{dep.name}</div>
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">v{dep.version}</div>
                </div>
                <span style={{
                  fontFamily: 'var(--font-code)',
                  color: statusText(dep.status),
                  backgroundColor: statusBg(dep.status),
                  border: `1px solid ${statusBorder(dep.status)}`,
                  padding: '2px 8px',
                  borderRadius: '99px',
                  fontSize: '11px'
                }}>
                  {dep.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}