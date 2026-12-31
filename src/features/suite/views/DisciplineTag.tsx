import type { Discipline } from '@/features/suite/suiteData';

export function DisciplineTag({ code }: { code: Discipline }) {
  return <span className={`suite-tag discipline--${code}`}>{code.toUpperCase()}</span>;
}
