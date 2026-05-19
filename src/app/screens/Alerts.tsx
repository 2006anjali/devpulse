import { useState } from 'react';
import { SeverityBadge } from '../components/SeverityBadge';

const allAlerts = [
  { severity: 'CRITICAL' as const, file: 'src/auth/login.ts', type: 'Security Risk', score: 94, detected: '2 hours ago' },
  { severity: 'HIGH' as const, file: 'lib/database/schema.sql', type: 'Breaking Change', score: 87, detected: '5 hours ago' },
  { severity: 'HIGH' as const, file: 'api/routes/payments.js', type: 'Logic Drift', score: 81, detected: '1 day ago' },
  { severity: 'MEDIUM' as const, file: 'components/UserProfile.tsx', type: 'Code Quality', score: 72, detected: '1 day ago' },
  { severity: 'MEDIUM' as const, file: 'utils/validation.ts', type: 'Pattern Anomaly', score: 68, detected: '2 days ago' },
];

export function Alerts() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState<typeof allAlerts[0] | null>(null);

  const filters = [
    { label: 'All', count: allAlerts.length },
    { label: 'Critical', count: allAlerts.filter(a => a.severity === 'CRITICAL').length },
    { label: 'High', count: allAlerts.filter(a => a.severity === 'HIGH').length },
    { label: 'Medium', count: allAlerts.filter(a => a.severity === 'MEDIUM').length },
  ];

  const filtered = activeFilter === 'All' ? allAlerts : allAlerts.filter(a => a.severity === activeFilter.toUpperCase());

  return (
    <div className="p-6">
      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        {filters.map((filter, i) => (
          <button
            key={i}
            onClick={() => setActiveFilter(filter.label)}
            style={{ fontFamily: 'var(--font-code)' }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              activeFilter === filter.label
                ? 'bg-[#00FF88] text-[#080C10]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[#00FF88] hover:text-[#00FF88]'
            }`}
          >
            {filter.label}({filter.count})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Alerts Table */}
        <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border-color)]">
                {['Severity', 'File Path', 'Type', 'Anomaly Score', 'Detected', 'Action'].map((h, i) => (
                  <th key={i} style={{ fontFamily: 'var(--font-code)' }} className="text-left px-4 py-3 text-[var(--text-muted)] text-xs uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((alert, i) => (
                <tr key={i} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer" onClick={() => setSelectedAlert(alert)}>
                  <td className="px-4 py-4"><SeverityBadge severity={alert.severity} /></td>
                  <td className="px-4 py-4">
                    <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm">{alert.file}</span>
                  </td>
                  <td className="px-4 py-4"><span className="text-[var(--text-secondary)] text-sm">{alert.type}</span></td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${alert.score}%`,
                          backgroundColor: alert.severity === 'CRITICAL' ? '#FF6B6B' : alert.severity === 'HIGH' ? '#FFB347' : '#4DABF7',
                        }} />
                      </div>
                      <span style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold text-sm min-w-[2rem] text-right">{alert.score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4"><span className="text-[var(--text-secondary)] text-sm">{alert.detected}</span></td>
                  <td className="px-4 py-4">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedAlert(alert); }}
                      className="px-3 py-1 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-lg text-xs hover:bg-[#00FF88]/20 transition-colors"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail Panel */}
        {selectedAlert && (
          <div className="bg-[var(--bg-sidebar)] rounded-xl border-2 border-[#00FF88]/30 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="text-[#00FF88] text-lg">◈</span>
                <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">Alert Details</h3>
              </div>
              <button onClick={() => setSelectedAlert(null)} className="text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xl">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">FILE PATH</div>
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-sm">{selectedAlert.file}</div>
              </div>
              <div className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">TYPE</div>
                <div className="text-[var(--text-primary)] text-sm">{selectedAlert.type}</div>
              </div>
              <div className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">ANOMALY SCORE</div>
                <div style={{ fontFamily: 'var(--font-display)' }} className="text-[#FF6B6B] text-2xl font-black">{selectedAlert.score}</div>
              </div>
              <div className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">DETECTED</div>
                <div className="text-[var(--text-primary)] text-sm">{selectedAlert.detected}</div>
              </div>
            </div>
            <div className="bg-[var(--bg-elevated)] rounded-lg p-4 border border-[var(--border-color)]">
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-2">AI RECOMMENDATION</div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                {selectedAlert.severity === 'CRITICAL'
                  ? '⚠️ Immediate action required! This file shows critical security vulnerabilities. Review and patch before next deployment.'
                  : selectedAlert.severity === 'HIGH'
                  ? '🔶 High priority issue detected. Schedule review within 24 hours to prevent production issues.'
                  : '🔵 Medium priority. Add to next sprint for code quality improvement.'}
              </p>
            </div>
            <div className="flex gap-3 mt-4">
              <button className="px-4 py-2 bg-[#FF6B6B] text-white rounded-lg text-sm font-bold hover:bg-[#FF6B6B]/80 transition-colors">Mark as Resolved</button>
              <button className="px-4 py-2 bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)] rounded-lg text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-colors">Snooze 24h</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}