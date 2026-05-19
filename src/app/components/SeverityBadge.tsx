const severityColors = {
  CRITICAL: { bg: '#FF6B6B', border: '#FF6B6B' },
  HIGH: { bg: '#FFB347', border: '#FFB347' },
  MEDIUM: { bg: '#4DABF7', border: '#4DABF7' },
  LOW: { bg: '#00FF88', border: '#00FF88' },
};

export function SeverityBadge({ severity }: { severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' }) {
  const colors = severityColors[severity];
  return (
    <span
      style={{
        fontFamily: 'var(--font-code)',
        backgroundColor: `${colors.bg}20`,
        borderColor: colors.border,
        color: colors.bg,
      }}
      className="px-2 py-0.5 rounded-md border text-[10px] font-semibold uppercase tracking-wide inline-block"
    >
      {severity}
    </span>
  );
}
