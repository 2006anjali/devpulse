import { useState } from 'react';
import { Github, Download, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const API = 'http://127.0.0.1:8000';

export function GitHubImport() {
  const [repoUrl, setRepoUrl] = useState('');
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([
    { repo: 'pallets/flask', files: 10, time: 'just now', status: 'success' },
    { repo: 'demo/devpulse', files: 5, time: '1 day ago', status: 'success' },
  ]);

  const importRepo = async () => {
    if (!repoUrl.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(`${API}/github-import?repo_url=${encodeURIComponent(repoUrl)}&token=${token}`, { method: 'POST' });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
        setHistory(prev => [{ repo: data.repo, files: data.files_inserted, time: 'just now', status: 'success' }, ...prev]);
      }
    } catch (e) {
      setError('Backend se connect nahi ho pa raha. Uvicorn chal raha hai?');
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl p-6 border border-[var(--border-color)]">
        <div className="flex items-center gap-3 mb-2">
          <Github size={24} className="text-[#00FF88]" />
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] text-xl font-bold">GitHub Repo Import</h2>
        </div>
        <p style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-sm">// Connect your GitHub repo — DevPulse will analyze and index your code</p>
      </div>

      {/* Import Form */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl p-6 border border-[var(--border-color)] space-y-4">
        <div>
          <label style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs uppercase tracking-wider mb-2 block">GITHUB REPO URL</label>
          <input
            type="text"
            value={repoUrl}
            onChange={e => setRepoUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && importRepo()}
            placeholder="https://github.com/username/repository"
            style={{ fontFamily: 'var(--font-code)' }}
            className="w-full px-4 py-3 bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#00FF88] focus:outline-none transition-colors text-sm"
          />
        </div>
        <div>
          <label style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs uppercase tracking-wider mb-2 block">GITHUB TOKEN (optional)</label>
          <input
            type="password"
            value={token}
            onChange={e => setToken(e.target.value)}
            placeholder="ghp_xxxxxxxxxxxx"
            style={{ fontFamily: 'var(--font-code)' }}
            className="w-full px-4 py-3 bg-[var(--bg-elevated)] border border-[var(--border-color)] rounded-xl text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#00FF88] focus:outline-none transition-colors text-sm"
          />
        </div>
        <button
          onClick={importRepo}
          disabled={loading || !repoUrl.trim()}
          className="w-full py-3 bg-[#00FF88] text-[#080C10] rounded-xl font-bold text-sm hover:bg-[#00FF88]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? <><Loader size={16} className="animate-spin" /> Importing...</> : <><Download size={16} /> Import & Analyze Repo</>}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-[#00FF88]/10 rounded-xl p-6 border border-[#00FF88]/30">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle size={20} className="text-[#00FF88]" />
            <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#00FF88] font-bold">Import Successful!</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'REPO', value: result.repo },
              { label: 'FILES FOUND', value: result.files_found },
              { label: 'FILES INDEXED', value: result.files_inserted },
            ].map((item, i) => (
              <div key={i} className="bg-[var(--bg-elevated)] rounded-lg p-3">
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mb-1">{item.label}</div>
                <div style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] font-bold">{item.value}</div>
              </div>
            ))}
          </div>
          <p className="text-[var(--text-secondary)] text-sm mt-4">✅ Code indexed in MongoDB! Go to Code Search to query this repo with AI.</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-[#FF6B6B]/10 rounded-xl p-4 border border-[#FF6B6B]/30 flex items-center gap-3">
          <AlertCircle size={20} className="text-[#FF6B6B]" />
          <p style={{ fontFamily: 'var(--font-code)' }} className="text-[#FF6B6B] text-sm">{error}</p>
        </div>
      )}

      {/* Import History */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl border border-[var(--border-color)] overflow-hidden">
        <div className="p-4 border-b border-[var(--border-color)]">
          <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[var(--text-primary)] font-bold">Import History</h3>
        </div>
        {history.map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--bg-elevated)] transition-colors">
            <Github size={18} className="text-[var(--text-muted)]" />
            <div className="flex-1">
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-primary)] text-sm font-bold">{item.repo}</div>
              <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs">{item.files} files indexed · {item.time}</div>
            </div>
            <span className="px-2 py-1 bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] rounded-full text-xs font-bold">✓ {item.status}</span>
          </div>
        ))}
      </div>

      {/* Tips */}
      <div className="bg-[var(--bg-sidebar)] rounded-xl p-5 border border-[#4DABF7]/20">
        <h3 style={{ fontFamily: 'var(--font-display)' }} className="text-[#4DABF7] font-bold mb-3">💡 Tips</h3>
        <ul className="space-y-2">
          {[
            'Public repos work without a token',
            'For private repos, generate a GitHub Personal Access Token',
            'DevPulse indexes up to 10 files per import',
            'After import, use Code Search to query your repo with AI',
          ].map((tip, i) => (
            <li key={i} style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-xs flex items-start gap-2">
              <span className="text-[#4DABF7]">→</span> {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}