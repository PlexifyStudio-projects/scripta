const modifiers = {
  Completed: 'completed',
  'Pending co-sign': 'cosign',
  Scheduled: 'scheduled',
} as const;

export type VisitStatusName = keyof typeof modifiers;

export function VisitBadge({ status }: { status: VisitStatusName }) {
  return (
    <span className={`visit-badge visit-badge--${modifiers[status]}`}>{status}</span>
  );
}
