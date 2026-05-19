export function MetricCard({
  color,
  label,
  value,
  subtitle,
}: {
  color: string;
  label: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="bg-[var(--bg-sidebar)] rounded-xl p-[18px] border-t-2" style={{ borderTopColor: color }}>
      <div style={{ fontFamily: 'var(--font-code)' }} className="text-[var(--text-muted)] text-[10px] uppercase tracking-wide mb-2">
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-display)' }} className="text-4xl font-bold text-[var(--text-primary)] mb-1">
        {value}
      </div>
      <div className="text-[var(--text-secondary)] text-sm">{subtitle}</div>
    </div>
  );
}
