import { useEffect, useState } from 'react';
import { Trophy, Medal, Star } from 'lucide-react';

const API = 'http://127.0.0.1:8000';

export function Leaderboard() {
  const [board, setBoard] = useState([
    { user: 'alice_dev', points: 150, queries: 15, badges: 3 },
    { user: 'bob_coder', points: 90, queries: 9, badges: 2 },
    { user: 'you', points: 10, queries: 1, badges: 1 },
  ]);

  useEffect(() => {
    fetch(`${API}/leaderboard`)
      .then(r => r.json())
      .then(data => { if (data.leaderboard) setBoard(data.leaderboard); })
      .catch(() => {});
  }, []);

  const rankIcon = (i: number) => {
    if (i === 0) return '🥇';
    if (i === 1) return '🥈';
    if (i === 2) return '🥉';
    return `#${i + 1}`;
  };

  const rankColor = (i: number) => {
    if (i === 0) return '#FFD700';
    if (i === 1) return '#C0C0C0';
    if (i === 2) return '#CD7F32';
    return '#8B949E';
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header Card */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl p-6 border border-[#FFB347]/30 mb-6 text-center">
        <Trophy size={40} className="text-[#FFB347] mx-auto mb-3" />
        <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] text-2xl font-bold mb-1">Developer Leaderboard</h2>
        <p style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-sm">// top devs by codebase intelligence queries</p>
      </div>

      {/* Top 3 Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {board.slice(0, 3).map((dev, i) => (
          <div key={i} className="bg-[var(--bg-sidebar)] rounded-xl p-5 border text-center" style={{ borderColor: rankColor(i) + '40' }}>
            <div className="text-3xl mb-2">{rankIcon(i)}</div>
            <div style={{ fontFamily: 'var(--font-display)', color: rankColor(i) }} className="text-lg font-bold mb-1">{dev.user}</div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-3">developer</div>
            <div style={{ color: rankColor(i) }} className="text-3xl font-black mb-1">{dev.points}</div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">POINTS</div>
            <div className="flex justify-center gap-3 mt-3">
              <span className="text-xs text-[var(--text-secondary)]">🔍 {dev.queries} queries</span>
              <span className="text-xs text-[var(--text-secondary)]">🏅 {dev.badges} badges</span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
        <div className="grid grid-cols-5 gap-4 p-4 border-b border-[var(--border-color)]">
          {['RANK', 'DEVELOPER', 'POINTS', 'QUERIES', 'BADGES'].map((h, i) => (
            <div key={i} style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs uppercase tracking-wider">{h}</div>
          ))}
        </div>
        {board.map((dev, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 p-4 border-b border-[var(--border-color)] hover:bg-[var(--bg-elevated)] transition-colors">
            <div style={{ fontFamily: 'var(--font-code)', color: rankColor(i) }} className="font-bold">{rankIcon(i)}</div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)]">{dev.user}</div>
            <div style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">{dev.points}</div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)]">{dev.queries}</div>
            <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)]">{'🏅'.repeat(Math.min(dev.badges, 3))}</div>
          </div>
        ))}
      </div>
    </div>
  );
}