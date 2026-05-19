import { useEffect, useState } from 'react';
import { MetricCard } from '../components/MetricCard';
import { SeverityBadge } from '../components/SeverityBadge';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const chartData = [
  { day: 'Mon', score: 68 },
  { day: 'Tue', score: 71 },
  { day: 'Wed', score: 69 },
  { day: 'Thu', score: 73 },
  { day: 'Fri', score: 72 },
  { day: 'Sat', score: 73 },
  { day: 'Sun', score: 74 },
];

const recentDrifts = [
  { severity: 'CRITICAL' as const, file: 'src/auth/login.ts', score: 94 },
  { severity: 'HIGH' as const, file: 'lib/database/schema.sql', score: 87 },
  { severity: 'MEDIUM' as const, file: 'api/routes/payments.js', score: 72 },
];

export function Dashboard() {
  const [filesCount, setFilesCount] = useState('127');
  const [healthScore, setHealthScore] = useState('74');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/health')
      .then(r => r.json())
      .then(data => {
        if (data.total_chunks) setFilesCount(String(data.total_chunks));
        if (data.health_score) setHealthScore(String(data.health_score));
      })
      .catch(() => {});
  }, []);

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-4 gap-4">
        <MetricCard color="#00FF88" label="HEALTH SCORE" value={healthScore} subtitle="out of 100" />
        <MetricCard color="#4DABF7" label="FILES ANALYZED" value={filesCount} subtitle="total chunks" />
        <MetricCard color="#FFB347" label="ACTIVE ALERTS" value="3" subtitle="drift events" />
        <MetricCard color="#FF6B6B" label="RISK LEVEL" value="MED" subtitle="moderate risk" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-[var(--bg-sidebar)] rounded-xl p-[18px] border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">
            Code Health Timeline
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FF88" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00FF88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
              <XAxis dataKey="day" stroke="#6E7681" style={{ fontFamily: 'var(--font-code)', fontSize: '11px' }} />
              <YAxis stroke="#6E7681" style={{ fontFamily: 'var(--font-code)', fontSize: '11px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#161B22',
                  border: '1px solid #30363D',
                  borderRadius: '8px',
                  fontFamily: 'var(--font-code)',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="score" stroke="#00FF88" strokeWidth={2} fill="url(#scoreGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--bg-sidebar)] rounded-xl p-[18px] border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">
            Recent Drifts
          </h3>
          <div className="space-y-3">
            {recentDrifts.map((drift, i) => (
              <div key={i} className="flex items-center gap-3">
                <SeverityBadge severity={drift.severity} />
                <div className="flex-1 min-w-0">
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-xs truncate">
                    {drift.file}
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold text-sm">
                  {drift.score}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[var(--bg-sidebar)] rounded-xl p-[18px] border-2 border-[#00FF88]/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00FF88]/5 to-transparent pointer-events-none" />
        <div className="relative">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-[#00FF88] text-lg">◈</span>
              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">
                Today's AI Pulse Report
              </h3>
            </div>
            <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">
              {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
          <p className="text-[var(--text-secondary)] text-sm mb-4 leading-relaxed">
            Analysis complete. Detected 2 high-risk changes in authentication layer and database schema. Recommend immediate review before deployment.
          </p>
          <div className="space-y-2">
            {[
              'Review auth/login.ts for potential SQL injection vector',
              'Validate schema migration rollback strategy',
              'Update integration tests for new payment flow'
            ].map((action, i) => (
              <div key={i} className="flex items-start gap-3">
                <span
                  style={{ fontFamily: 'var(--font-code)' }}
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#00FF88] text-[#080C10] text-xs font-bold flex-shrink-0"
                >
                  {i + 1}
                </span>
                <span className="text-[var(--text-primary)] text-sm">{action}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}