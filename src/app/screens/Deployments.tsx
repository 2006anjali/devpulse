import { useState } from 'react';

const deployments = [
  { id: 'dep-001', env: 'Production', branch: 'main', commit: 'a3f9c2e', author: 'alice_dev', status: 'success', time: '2 hours ago', duration: '4m 32s' },
  { id: 'dep-002', env: 'Staging', branch: 'feature/auth-fix', commit: 'b7d1e4f', author: 'you', status: 'success', time: '5 hours ago', duration: '3m 18s' },
  { id: 'dep-003', env: 'Production', branch: 'main', commit: 'c9a2b5d', author: 'bob_coder', status: 'failed', time: '1 day ago', duration: '2m 01s' },
  { id: 'dep-004', env: 'Dev', branch: 'feature/payments', commit: 'd4e7f8a', author: 'carol_eng', status: 'running', time: 'just now', duration: '1m 45s' },
  { id: 'dep-005', env: 'Staging', branch: 'hotfix/db-schema', commit: 'e2c4a1b', author: 'alice_dev', status: 'success', time: '2 days ago', duration: '5m 12s' },
];

const envColors: Record<string, string> = {
  Production: '#FF6B6B',
  Staging: '#FFB347',
  Dev: '#4DABF7',
};

const statusConfig: Record<string, { color: string; bg: string; label: string }> = {
  success: { color: '#00FF88', bg: '#00FF8810', label: '✓ Success' },
  failed: { color: '#FF6B6B', bg: '#FF6B6B10', label: '✗ Failed' },
  running: { color: '#4DABF7', bg: '#4DABF710', label: '⟳ Running' },
};

export function Deployments() {
  const [selected, setSelected] = useState<typeof deployments[0] | null>(null);
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'Production', 'Staging', 'Dev'];
  const filtered = filter === 'All' ? deployments : deployments.filter(d => d.env === filter);

  return (
    <div className="p-6 space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'TOTAL DEPLOYS', value: '24', color: '#4DABF7' },
          { label: 'SUCCESS RATE', value: '87%', color: '#00FF88' },
          { label: 'AVG DURATION', value: '3m 42s', color: '#FFB347' },
          { label: 'LAST DEPLOY', value: '2h ago', color: '#FF6B6B' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--bg-sidebar)] rounded-xl p-4 border border-[var(--border-color)]" style={{ borderTopColor: stat.color, borderTopWidth: 2 }}>
            <div style={{ fontFamily: 'var(--font-code)', color: 'var(--text-muted)' }} className="text-xs uppercase tracking-wider mb-2">{stat.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', color: stat.color }} className="text-2xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {filters.map((f, i) => (
          <button key={i} onClick={() => setFilter(f)}
            style={{ fontFamily: 'var(--font-code)' }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              filter === f ? 'bg-[#00FF88] text-[#080C10]' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[#00FF88] hover:text-[#00FF88]'
            }`}>{f}</button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border-color)]">
              {['ID', 'Environment', 'Branch', 'Commit', 'Author', 'Duration', 'Status', 'Time', 'Action'].map((h, i) => (
                <th key={i} style={{ fontFamily: 'var(--font-code)' }} className="text-left px-4 py-3 text-[var(--text-muted)] text-xs uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((dep, i) => (
              <tr key={i} onClick={() => setSelected(dep)} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer">
                <td className="px-4 py-3"><span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{dep.id}</span></td>
                <td className="px-4 py-3">
                  <span style={{ fontFamily: 'var(--font-code)', color: envColors[dep.env], backgroundColor: envColors[dep.env] + '20', border: `1px solid ${envColors[dep.env]}40` }} className="px-2 py-1 rounded-full text-xs">{dep.env}</span>
                </td>
                <td className="px-4 py-3"><span style={{ fontFamily: 'var(--font-code)' }} className="text-[#4DABF7] text-xs">{dep.branch}</span></td>
                <td className="px-4 py-3"><span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{dep.commit}</span></td>
                <td className="px-4 py-3"><span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm">{dep.author}</span></td>
                <td className="px-4 py-3"><span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-xs">{dep.duration}</span></td>
                <td className="px-4 py-3">
                  <span style={{ fontFamily: 'var(--font-code)', color: statusConfig[dep.status].color, backgroundColor: statusConfig[dep.status].bg }} className="px-2 py-1 rounded-full text-xs font-bold">{statusConfig[dep.status].label}</span>
                </td>
                <td className="px-4 py-3"><span className="text-[var(--text-muted)] text-xs">{dep.time}</span></td>
                <td className="px-4 py-3">
                  <button onClick={e => { e.stopPropagation(); setSelected(dep); }} className="px-3 py-1 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-lg text-xs hover:bg-[#00FF88]/20 transition-colors">Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="bg-[var(--bg-sidebar)] rounded-xl border-2 border-[#00FF88]/30 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#00FF88]">◈</span>
              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">Deployment Details — {selected.id}</h3>
            </div>
            <button onClick={() => setSelected(null)} className="text-[var(--text-muted)] hover:text-white text-xl">✕</button>
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: 'ENVIRONMENT', value: selected.env, color: envColors[selected.env] },
              { label: 'BRANCH', value: selected.branch, color: '#4DABF7' },
              { label: 'COMMIT', value: selected.commit, color: '#00FF88' },
              { label: 'AUTHOR', value: selected.author, color: '#E6EDF3' },
              { label: 'DURATION', value: selected.duration, color: '#FFB347' },
              { label: 'STATUS', value: statusConfig[selected.status].label, color: statusConfig[selected.status].color },
            ].map((item, i) => (
              <div key={i} className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">{item.label}</div>
                <div style={{ fontFamily: 'var(--font-code)', color: item.color }} className="text-sm font-bold">{item.value}</div>
              </div>
            ))}
          </div>
          {selected.status === 'failed' && (
            <div className="bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 rounded-lg p-4 mb-4">
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#FF6B6B] text-xs mb-2">ERROR LOG</div>
              <pre style={{ fontFamily: 'var(--font-code)' }} className="text-[#FF6B6B] text-xs">{`Error: Build failed at step 3/8
npm ERR! code ELIFECYCLE
npm ERR! Test suite failed to run
→ Fix: Check test coverage in payments module`}</pre>
            </div>
          )}
          <div className="flex gap-3">
            {selected.status === 'failed' && (
              <button className="px-4 py-2 bg-[#00FF88] text-[#080C10] rounded-lg text-sm font-bold hover:bg-[#00FF88]/80">🔄 Redeploy</button>
            )}
            <button className="px-4 py-2 bg-[#FF6B6B]/20 border border-[#FF6B6B]/30 text-[#FF6B6B] rounded-lg text-sm hover:bg-[#FF6B6B]/30 transition-colors">↩ Rollback</button>
            <button className="px-4 py-2 bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)] rounded-lg text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-colors">📋 View Logs</button>
          </div>
        </div>
      )}
    </div>
  );
}