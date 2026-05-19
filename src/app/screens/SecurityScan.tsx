import { useState } from 'react';

const vulnerabilities = [
  { id: 'CVE-2024-1234', severity: 'CRITICAL', package: 'lodash', version: '4.17.15', fixedIn: '4.17.21', description: 'Prototype pollution vulnerability allowing arbitrary code execution', file: 'package.json' },
  { id: 'CVE-2024-5678', severity: 'HIGH', package: 'axios', version: '0.21.1', fixedIn: '0.21.4', description: 'SSRF vulnerability in redirect handling', file: 'package.json' },
  { id: 'CVE-2023-9012', severity: 'HIGH', package: 'jsonwebtoken', version: '8.5.1', fixedIn: '9.0.0', description: 'Algorithm confusion attack in JWT verification', file: 'src/auth/login.ts' },
  { id: 'CVE-2023-3456', severity: 'MEDIUM', package: 'express', version: '4.17.1', fixedIn: '4.18.2', description: 'Open redirect vulnerability in path handling', file: 'api/routes/payments.js' },
  { id: 'CVE-2023-7890', severity: 'LOW', package: 'cookie', version: '0.4.1', fixedIn: '0.5.0', description: 'Cookie parsing vulnerability with large inputs', file: 'src/middleware/auth.ts' },
];

const securityChecks = [
  { name: 'SQL Injection Protection', status: 'fail', file: 'src/auth/login.ts' },
  { name: 'XSS Prevention Headers', status: 'pass', file: 'src/middleware/security.ts' },
  { name: 'CSRF Protection', status: 'pass', file: 'src/middleware/csrf.ts' },
  { name: 'Rate Limiting', status: 'warn', file: 'api/routes/payments.js' },
  { name: 'Input Validation', status: 'fail', file: 'utils/validation.ts' },
  { name: 'Secure Cookie Settings', status: 'pass', file: 'src/middleware/auth.ts' },
  { name: 'HTTPS Enforcement', status: 'pass', file: 'server.ts' },
  { name: 'Password Hashing', status: 'pass', file: 'src/auth/login.ts' },
];

const severityConfig: Record<string, { color: string; bg: string }> = {
  CRITICAL: { color: '#FF6B6B', bg: '#FF6B6B15' },
  HIGH: { color: '#FFB347', bg: '#FFB34715' },
  MEDIUM: { color: '#4DABF7', bg: '#4DABF715' },
  LOW: { color: '#00FF88', bg: '#00FF8815' },
};

const checkConfig: Record<string, { color: string; icon: string }> = {
  pass: { color: '#00FF88', icon: '✓' },
  fail: { color: '#FF6B6B', icon: '✗' },
  warn: { color: '#FFB347', icon: '⚠' },
};

export function SecurityScan() {
  const [selected, setSelected] = useState<typeof vulnerabilities[0] | null>(null);
  const [filter, setFilter] = useState('All');

  const filters = ['All', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
  const filtered = filter === 'All' ? vulnerabilities : vulnerabilities.filter(v => v.severity === filter);

  const score = 42;
  const passed = securityChecks.filter(c => c.status === 'pass').length;

  return (
    <div className="p-6 space-y-6">

      {/* Score Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'SECURITY SCORE', value: `${score}/100`, color: '#FF6B6B' },
          { label: 'VULNERABILITIES', value: vulnerabilities.length.toString(), color: '#FFB347' },
          { label: 'CHECKS PASSED', value: `${passed}/${securityChecks.length}`, color: '#00FF88' },
          { label: 'CRITICAL ISSUES', value: vulnerabilities.filter(v => v.severity === 'CRITICAL').length.toString(), color: '#FF6B6B' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--bg-sidebar)] rounded-xl p-4 border border-[var(--border-color)]" style={{ borderTopColor: stat.color, borderTopWidth: 2 }}>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs uppercase tracking-wider mb-2">{stat.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', color: stat.color }} className="text-2xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* Vulnerabilities */}
        <div className="col-span-2 space-y-4">
          <div className="flex gap-2">
            {filters.map((f, i) => (
              <button key={i} onClick={() => setFilter(f)}
                style={{ fontFamily: 'var(--font-code)' }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filter === f ? 'bg-[#00FF88] text-[#080C10]' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-[#00FF88] hover:text-[#00FF88]'
                }`}>{f}</button>
            ))}
          </div>

          <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
            {filtered.map((vuln, i) => (
              <div key={i} onClick={() => setSelected(vuln)}
                className="flex items-center gap-4 p-4 border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer">
                <div style={{ backgroundColor: severityConfig[vuln.severity].bg, border: `1px solid ${severityConfig[vuln.severity].color}40` }} className="px-2 py-1 rounded">
                  <span style={{ fontFamily: 'var(--font-code)', color: severityConfig[vuln.severity].color }} className="text-xs font-bold">{vuln.severity}</span>
                </div>
                <div className="flex-1">
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#4DABF7] text-xs mb-1">{vuln.id}</div>
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm font-bold">{vuln.package} v{vuln.version}</div>
                  <div className="text-[var(--text-muted)] text-xs mt-1 truncate">{vuln.description}</div>
                </div>
                <div className="text-right">
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs">Fix: v{vuln.fixedIn}</div>
                  <button onClick={e => { e.stopPropagation(); setSelected(vuln); }}
                    className="mt-1 px-2 py-1 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded text-xs hover:bg-[#00FF88]/20 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Checks */}
        <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden h-fit">
          <div className="p-4 border-b border-[var(--border-color)]">
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Security Checklist</h3>
          </div>
          <div className="p-4 space-y-3">
            {securityChecks.map((check, i) => (
              <div key={i} className="flex items-center gap-3">
                <span style={{ color: checkConfig[check.status].color }} className="text-lg font-bold w-5">{checkConfig[check.status].icon}</span>
                <div className="flex-1">
                  <div className="text-[var(--text-primary)] text-xs">{check.name}</div>
                  <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-[10px]">{check.file}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="bg-[var(--bg-sidebar)] rounded-xl border-2 border-[#FF6B6B]/30 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-[#FF6B6B]">🛡️</span>
              <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#FF6B6B] font-bold">{selected.id}</h3>
            </div>
            <button onClick={() => setSelected(null)} className="text-[var(--text-muted)] hover:text-white text-xl">✕</button>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            {[
              { label: 'PACKAGE', value: selected.package },
              { label: 'AFFECTED VERSION', value: `v${selected.version}` },
              { label: 'FIXED IN', value: `v${selected.fixedIn}` },
              { label: 'FILE', value: selected.file },
            ].map((item, i) => (
              <div key={i} className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">{item.label}</div>
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm font-bold">{item.value}</div>
              </div>
            ))}
          </div>
          <div className="bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 rounded-lg p-4 mb-4">
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#FF6B6B] text-xs mb-2">DESCRIPTION</div>
            <p className="text-[var(--text-secondary)] text-sm">{selected.description}</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-[#00FF88] text-[#080C10] rounded-lg text-sm font-bold hover:bg-[#00FF88]/80">⬆ Update Package</button>
            <button className="px-4 py-2 bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--text-secondary)] rounded-lg text-sm hover:border-[#00FF88] hover:text-[#00FF88] transition-colors">📋 View Advisory</button>
          </div>
        </div>
      )}
    </div>
  );
}