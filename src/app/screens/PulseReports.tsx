import { useEffect, useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

const risks = [
  { emoji: '🔴', title: 'SQL Injection Risk', description: 'Unsanitized user input detected in auth/login.ts query builder' },
  { emoji: '🟡', title: 'Breaking Schema Change', description: 'Database migration lacks rollback strategy for production deployment' },
  { emoji: '🔵', title: 'Missing Test Coverage', description: 'New payment flow routes have no integration tests' },
];

export function PulseReports() {
  const [healthScore, setHealthScore] = useState(74);
  const [reportDate, setReportDate] = useState('April 24, 2026');
  const [summary, setSummary] = useState('Codebase health stable at 74/100. 2 critical issues detected requiring immediate attention.');
  const [actionItems, setActionItems] = useState([
    'Patch SQL injection vulnerability in src/auth/login.ts before 2pm deploy',
    'Review database migration rollback plan with DevOps team',
    'Add integration tests for payment flow routes'
  ]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/pulse-report')
      .then(r => r.json())
      .then(data => {
        if (data.health_score) setHealthScore(data.health_score);
        if (data.date) setReportDate(data.date);
        if (data.summary) setSummary(data.summary);
        if (data.action_items) setActionItems(data.action_items);
      })
      .catch(() => {});
  }, []);

  const healthData = [
    { name: 'Health', value: healthScore },
    { name: 'Remaining', value: 100 - healthScore },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[var(--bg-sidebar)] rounded-xl p-[18px] border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">
            Health Score
          </h3>
          <div className="flex items-center justify-center">
            <div className="relative">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie data={healthData} cx={100} cy={100} innerRadius={70} outerRadius={90} startAngle={90} endAngle={-270} dataKey="value">
                    <Cell fill="#00FF88" />
                    <Cell fill="#30363D" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] text-5xl font-bold">
                  {healthScore}
                </div>
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-sm">/100</div>
              </div>
            </div>
          </div>
          <p className="text-center text-[var(--text-secondary)] text-sm mt-4">Good — Above average</p>
        </div>

        <div className="bg-[var(--bg-sidebar)] rounded-xl p-[18px] border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">
            Top Risks Today
          </h3>
          <div className="space-y-3">
            {risks.map((risk, i) => (
              <div key={i} className="bg-[var(--bg-elevated)] rounded-lg p-3 border border-[var(--border-color)]">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{risk.emoji}</span>
                  <div>
                    <h4 className="text-[var(--text-primary)] font-semibold text-sm mb-1">{risk.title}</h4>
                    <p className="text-[var(--text-secondary)] text-xs leading-relaxed">{risk.description}</p>
                  </div>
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
              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">AI Morning Briefing</h3>
            </div>
            <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{reportDate}</span>
          </div>
          <p className="text-[var(--text-secondary)] text-sm mb-4 leading-relaxed">{summary}</p>
          <div className="space-y-2">
            {actionItems.map((action, i) => (
              <div key={i} className="flex items-start gap-3">
                <span style={{ fontFamily: 'var(--font-code)' }} className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#00FF88] text-[#080C10] text-xs font-bold flex-shrink-0">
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