import type { LibraryStatusFilter } from '../../models';
import type { LibraryTabsProps } from './LibraryTabs.types';
import styles from './LibraryTabs.module.css';

const STATUS_OPTIONS: Array<{
  value: LibraryStatusFilter;
  label: string;
  dotVariant?: 'published' | 'draft';
}> = [
  { value: 'all', label: 'Всі' },
  { value: 'published', label: 'Опубліковані', dotVariant: 'published' },
  { value: 'draft', label: 'Чернетки', dotVariant: 'draft' },
];

export function LibraryTabs({
  activeTab,
  onTabChange,
  myTotal,
  likedTotal,
  statusFilter,
  onStatusFilterChange,
}: LibraryTabsProps) {
  return (
    <div className={styles.nav}>
      <div className={styles.tabs} role="tablist" aria-label="Розділи бібліотеки">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'my'}
          className={`${styles.tabButton} ${activeTab === 'my' ? styles.isActive : ''}`}
          onClick={() => onTabChange('my')}
        >
          <span>Мої вікторини</span>
          <span className={styles.countBadge}>{myTotal}</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'liked'}
          className={`${styles.tabButton} ${activeTab === 'liked' ? styles.isActive : ''}`}
          onClick={() => onTabChange('liked')}
        >
          <span>Вподобані</span>
          <span className={styles.countBadge}>{likedTotal}</span>
        </button>
      </div>

      {activeTab === 'my' && (
        <div
          className={styles.statusTrack}
          role="group"
          aria-label="Фільтр за статусом вікторин"
        >
          {STATUS_OPTIONS.map((option) => {
            const isSelected = statusFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                className={`${styles.statusButton} ${isSelected ? styles.isActive : ''}`}
                onClick={() => onStatusFilterChange(option.value)}
              >
                {option.dotVariant && (
                  <span
                    className={`${styles.statusDot} ${
                      option.dotVariant === 'published'
                        ? styles.statusDotPublished
                        : styles.statusDotDraft
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
