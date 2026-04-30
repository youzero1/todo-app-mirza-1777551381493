import clsx from 'clsx';
import { FilterType } from '@/types';
import styles from './FilterBar.module.css';

type FilterBarProps = {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function FilterBar({ filter, onFilterChange }: FilterBarProps) {
  return (
    <div className={styles.bar}>
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={clsx(styles.btn, filter === f.value && styles.active)}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
