import type { DietaryType } from '../types/menu';

export function DietaryBadge({ type }: { type: DietaryType }) {
  const styles = {
    veg: { border: 'border-emerald-600', dot: 'bg-emerald-600', label: 'Veg' },
    egg: { border: 'border-amber-500', dot: 'bg-amber-500', label: 'Egg' },
    'non-veg': { border: 'border-rose-600', dot: 'bg-rose-600', label: 'Non-Veg' },
  }[type];

  return (
    <span
      title={styles.label}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${styles.border}`}
    >
      <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
    </span>
  );
}