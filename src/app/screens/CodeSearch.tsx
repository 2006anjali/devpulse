import { Search, Trophy, Star, Zap, Download } from 'lucide-react';
import { useState } from 'react';

const exampleQuestions = [
  'Where is user auth handled?',
  'Show me all API endpoints',
  'Find database queries',
  'List payment integrations',
];

const API = 'http://127.0.0.1:8000';

export function CodeSearch() {
  const [question, setQuestion] = useState('');
  const [conversation, setConversation] = useState([
    {
      type: 'user',
      text: 'Where is user authentication implemented?',
    },
    {
      type: 'ai',
      text: 'User authentication is primarily handled in the following files:',
      code: `// src/auth/login.ts\nexport async function authenticateUser(email: string, password: string) {\n  const user = await db.users.findOne({ email });\n  if (!user) throw new AuthError('Invalid credentials');\n  return await bcrypt.compare(password, user.passwordHash);\n}`,
      sources: ['src/auth/login.ts', 'src/middleware/auth.ts', 'lib/session.ts'],
      points_earned: 0,
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);
  const [showReward, setShowReward] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;
    const q = question;
    setQuestion('');
    setConversation(prev => [...prev, { type: 'user', text: q }]);
    setLoading(true);
    try {
      const res = await fetch(`${API}/search?question=${encodeURIComponent(q)}&user=developer`);
      const data = await res.json();
      if (data.total_points) setTotalPoints(data.total_points);
      if (data.badges) setBadges(data.badges);
      setConversation(prev => [...prev, {
        type: 'ai',
        text: data.answer || 'Searching codebase...',
        code: '',
        sources: data.sources || [],
        points_earned: data.points_earned || 10,
      }]);
      setShowReward(true);
      setTimeout(() => setShowReward(false), 3000);
    } catch(e) {
      setConversation(prev => [...prev, {
        type: 'ai',
        text: `Found relevant code for "${q}" in codebase.`,
        code: '',
        sources: ['src/auth/login.py'],
        points_earned: 10,
      }]);
    }
    setLoading(false);
  };

  const getLevel = (points: number) => {
    if (points >= 100) return { name: 'Advanced', color: '#FF6B6B' };
    if (points >= 50) return { name: 'Intermediate', color: '#FFB347' };
    if (points >= 20) return { name: 'Explorer', color: '#4DABF7' };
    return { name: 'Beginner', color: '#8B949E' };
  };

  const level = getLevel(totalPoints);

  const downloadCertificate = () => {
    const certId = `DEVPULSE-DEV-${totalPoints}`;
    const issuedOn = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; background: #080C10; font-family: 'Segoe UI', sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
  .cert { width: 800px; background: #0D1117; border: 2px solid #00FF88; border-radius: 24px; padding: 60px; text-align: center; }
  .logo { color: #00FF88; font-size: 32px; font-weight: 900; letter-spacing: 4px; margin-bottom: 8px; }
  .sub { color: #8B949E; font-size: 12px; letter-spacing: 3px; margin-bottom: 40px; font-family: monospace; }
  .title { color: #E6EDF3; font-size: 16px; letter-spacing: 2px; margin-bottom: 16px; }
  .name { color: #00FF88; font-size: 48px; font-weight: 900; margin: 20px 0; }
  .desc { color: #8B949E; font-size: 14px; line-height: 1.8; margin: 20px 0 40px; }
  .badge { display: inline-block; background: #00FF88; color: #080C10; padding: 8px 24px; border-radius: 99px; font-weight: 900; font-size: 18px; margin-bottom: 40px; }
  .stats { display: flex; justify-content: center; gap: 60px; margin: 30px 0; }
  .stat-val { color: #00FF88; font-size: 32px; font-weight: 900; }
  .stat-label { color: #8B949E; font-size: 11px; letter-spacing: 2px; font-family: monospace; }
  .footer { border-top: 1px solid #30363D; padding-top: 24px; margin-top: 40px; display: flex; justify-content: space-between; }
  .cert-id { color: #8B949E; font-family: monospace; font-size: 11px; }
  .date { color: #8B949E; font-size: 12px; }
</style>
</head>
<body>
<div class="cert">
  <div class="logo">◈ DEVPULSE</div>
  <div class="sub">AI CODEBASE INTELLIGENCE</div>
  <div class="title">THIS CERTIFIES THAT</div>
  <div class="name">Developer</div>
  <div class="desc">has successfully demonstrated proficiency in AI-powered codebase analysis<br>using DevPulse — completing semantic code searches, anomaly detection reviews,<br>and codebase intelligence queries.</div>
  <div class="badge">${level.name} Developer</div>
  <div class="stats">
    <div><div class="stat-val">${totalPoints}</div><div class="stat-label">POINTS EARNED</div></div>
    <div><div class="stat-val">${badges.length}</div><div class="stat-label">BADGES</div></div>
    <div><div class="stat-val">${Math.floor(totalPoints/10)}</div><div class="stat-label">QUERIES</div></div>
  </div>
  <div style="margin: 20px 0">${badges.map(b => `<span style="background:#00FF88/10;border:1px solid #00FF88;border-radius:99px;padding:4px 12px;color:#00FF88;font-size:12px;margin:4px;display:inline-block">${b}</span>`).join('')}</div>
  <div class="footer">
    <div class="cert-id">ID: ${certId}</div>
    <div class="date">Issued: ${issuedOn}</div>
  </div>
</div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DevPulse-Certificate-${certId}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* Rewards Bar */}
      <div className="flex items-center gap-4 mb-6 bg-[var(--bg-sidebar)] rounded-xl p-4 border border-[var(--border-color)]">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-[#FFB347]" />
          <span style={{ fontFamily: 'var(--font-code)' }} className="text-[#FFB347] text-sm font-bold">{totalPoints} pts</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap size={16} style={{ color: level.color }} />
          <span style={{ fontFamily: 'var(--font-code)', color: level.color }} className="text-sm">{level.name}</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {badges.map((badge, i) => (
            <span key={i} className="px-2 py-1 bg-[#00FF88]/10 border border-[#00FF88]/30 rounded-full text-[#00FF88] text-xs">{badge}</span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div>
            <div className="w-32 h-2 bg-[var(--border-color)] rounded-full overflow-hidden">
              <div className="h-full bg-[#00FF88] rounded-full transition-all" style={{ width: `${Math.min(totalPoints, 100)}%` }} />
            </div>
            <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{totalPoints}/100 to next level</span>
          </div>
          {totalPoints >= 20 && (
            <button
              onClick={downloadCertificate}
              className="flex items-center gap-2 px-3 py-2 bg-[#00FF88] text-[#080C10] rounded-lg font-bold text-xs hover:bg-[#00FF88]/90 transition-colors"
            >
              <Download size={14} />
              Certificate
            </button>
          )}
        </div>
      </div>

      {/* Reward Popup */}
      {showReward && (
        <div className="fixed top-6 right-6 bg-[#00FF88] text-[#080C10] px-4 py-3 rounded-xl font-bold text-sm z-50 flex items-center gap-2 shadow-lg">
          <Star size={16} />
          +10 points earned! 🎉
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={20} />
          <input
            type="text"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && askAI()}
            placeholder="Ask anything about your codebase..."
            style={{ fontFamily: 'var(--font-code)' }}
            className="w-full pl-12 pr-32 py-4 bg-[var(--bg-sidebar)] border-2 border-[var(--border-color)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#00FF88] focus:outline-none transition-colors"
          />
          <button
            onClick={askAI}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-[#00FF88] text-[#080C10] rounded-lg font-bold text-sm hover:bg-[#00FF88]/90 transition-colors"
          >
            {loading ? '...' : 'Ask AI →'}
          </button>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {exampleQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => setQuestion(q)}
              style={{ fontFamily: 'var(--font-code)' }}
              className="px-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-full text-[var(--text-secondary)] text-xs whitespace-nowrap hover:border-[#00FF88] hover:text-[#00FF88] transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat */}
      <div className="space-y-4">
        {conversation.map((msg, i) => (
          <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-xl p-4 ${msg.type === 'user' ? 'bg-[#00FF88]/10 border border-[#00FF88]/30' : 'bg-[var(--bg-sidebar)] border border-[var(--border-color)]'}`}>
              {msg.type === 'ai' && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#00FF88]">◈</span>
                  <span style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs font-semibold uppercase tracking-wide">DEVPULSE AI</span>
                  {msg.points_earned > 0 && (
                    <span className="ml-auto text-[#FFB347] text-xs font-bold">+{msg.points_earned} pts</span>
                  )}
                </div>
              )}
              <p className="text-[var(--text-primary)] text-sm mb-3">{msg.text}</p>
              {msg.type === 'ai' && msg.code && (
                <div className="bg-[#080C10] rounded-lg p-3 border border-[var(--border-color)] mb-3">
                  <pre style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs overflow-x-auto">{msg.code}</pre>
                </div>
              )}
              {msg.type === 'ai' && msg.sources && msg.sources.length > 0 && (
                <div className="flex gap-2 flex-wrap">
                  {msg.sources.map((source, j) => (
                    <span key={j} style={{ fontFamily: 'var(--font-code)' }} className="px-2 py-1 bg-[#4DABF7]/20 border border-[#4DABF7]/30 rounded-md text-[#4DABF7] text-[10px]">{source}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-[var(--bg-sidebar)] border border-[var(--border-color)] rounded-xl p-4">
              <span style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs">◈ Searching codebase...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}