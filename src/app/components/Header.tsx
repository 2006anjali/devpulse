import { ChevronDown } from 'lucide-react';

export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="border-b border-[var(--border-color)] bg-[var(--bg-sidebar)] px-6 py-4 flex items-center justify-between">
      <div>
        <h1 style={{ fontFamily: 'var(--font-display)' }} className="text-xl text-[var(--text-primary)] font-bold">
          {title}
        </h1>
        <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-xs mt-0.5">
          {subtitle}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/30">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse" />
          <span style={{ fontFamily: 'var(--font-code)' }} className="text-[#00FF88] text-xs font-semibold">
            LIVE
          </span>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] hover:border-[var(--text-muted)] transition-colors">
          <span style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-secondary)] text-sm">
            my-awesome-repo
          </span>
          <ChevronDown size={14} className="text-[var(--text-muted)]" />
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00FF88] to-[#4DABF7] flex items-center justify-center text-[#080C10] font-bold text-sm">
          U
        </div>
      </div>
    </div>
  );
}
