import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const weeklyData = [
  { day: 'Mon', commits: 8, alerts: 3, searches: 12 },
  { day: 'Tue', commits: 12, alerts: 5, searches: 18 },
  { day: 'Wed', commits: 6, alerts: 2, searches: 9 },
  { day: 'Thu', commits: 15, alerts: 7, searches: 24 },
  { day: 'Fri', commits: 10, alerts: 4, searches: 15 },
  { day: 'Sat', commits: 4, alerts: 1, searches: 6 },
  { day: 'Sun', commits: 3, alerts: 0, searches: 4 },
];

const healthTrend = [
  { day: 'Mon', score: 68 },
  { day: 'Tue', score: 71 },
  { day: 'Wed', score: 69 },
  { day: 'Thu', score: 73 },
  { day: 'Fri', score: 72 },
  { day: 'Sat', score: 73 },
  { day: 'Sun', score: 74 },
];

const languageData = [
  { name: 'TypeScript', value: 45, color: '#4DABF7' },
  { name: 'Python', value: 30, color: '#00FF88' },
  { name: 'JavaScript', value: 15, color: '#FFB347' },
  { name: 'SQL', value: 10, color: '#FF6B6B' },
];

const topFiles = [
  { file: 'src/auth/login.ts', changes: 24, risk: 'high' },
  { file: 'api/routes/payments.js', changes: 18, risk: 'high' },
  { file: 'lib/database/schema.sql', changes: 15, risk: 'medium' },
  { file: 'src/middleware/auth.ts', changes: 12, risk: 'low' },
  { file: 'utils/validation.ts', changes: 9, risk: 'medium' },
];

const riskColor: Record<string, string> = {
  high: '#FF6B6B',
  medium: '#FFB347',
  low: '#00FF88',
};

export function Analytics() {
  return (
    <div className="p-6 space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'TOTAL COMMITS', value: '58', color: '#4DABF7' },
          { label: 'AI SEARCHES', value: '88', color: '#00FF88' },
          { label: 'AVG HEALTH', value: '71', color: '#FFB347' },
          { label: 'FILES TRACKED', value: '127', color: '#FF6B6B' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--bg-sidebar)] rounded-xl p-4 border border-[var(--border-color)]" style={{ borderTopColor: stat.color, borderTopWidth: 2 }}>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs uppercase tracking-wider mb-2">{stat.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', color: stat.color }} className="text-2xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-[var(--bg-sidebar)] rounded-xl p-5 border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
              <XAxis dataKey="day" stroke="#6E7681" style={{ fontFamily: 'monospace', fontSize: '11px' }} />
              <YAxis stroke="#6E7681" style={{ fontFamily: 'monospace', fontSize: '11px' }} />
              <Tooltip contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px' }} />
              <Bar dataKey="commits" fill="#4DABF7" radius={[4, 4, 0, 0]} name="Commits" />
              <Bar dataKey="alerts" fill="#FF6B6B" radius={[4, 4, 0, 0]} name="Alerts" />
              <Bar dataKey="searches" fill="#00FF88" radius={[4, 4, 0, 0]} name="Searches" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--bg-sidebar)] rounded-xl p-5 border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">Languages</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={languageData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value">
                {languageData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {languageData.map((lang, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-xs flex-1">{lang.name}</span>
                <span style={{ fontFamily: 'var(--font-code)', color: lang.color }} className="text-xs font-bold">{lang.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-[var(--bg-sidebar)] rounded-xl p-5 border border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold mb-4">Health Score Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={healthTrend}>
              <defs>
                <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00FF88" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00FF88" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
              <XAxis dataKey="day" stroke="#6E7681" style={{ fontFamily: 'monospace', fontSize: '11px' }} />
              <YAxis stroke="#6E7681" domain={[60, 80]} style={{ fontFamily: 'monospace', fontSize: '11px' }} />
              <Tooltip contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D', borderRadius: '8px', fontFamily: 'monospace', fontSize: '12px' }} />
              <Area type="monotone" dataKey="score" stroke="#00FF88" strokeWidth={2} fill="url(#healthGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden h-fit">
          <div className="p-4 border-b border-[var(--border-color)]">
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Most Changed Files</h3>
          </div>
          <div className="divide-y divide-[var(--border-color)]">
            {topFiles.map((file, i) => (
              <div key={i} className="flex items-center gap-3 p-3 hover:bg-[var(--bg-elevated)] transition-colors">
                <span style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-muted)] text-xs w-4">#{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-xs truncate">{file.file}</div>
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-[10px]">{file.changes} changes</div>
                </div>
                <span style={{ color: riskColor[file.risk], backgroundColor: riskColor[file.risk] + '15', fontFamily: 'var(--font-code)' }} className="px-2 py-0.5 rounded-full text-[10px] font-bold">{file.risk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}