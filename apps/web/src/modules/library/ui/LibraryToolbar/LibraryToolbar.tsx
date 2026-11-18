import { CalendarIcon, ClockIcon, HeartIcon, SearchInput } from '../../../../shared';
import type { LibrarySortBy } from '../../models';
import type { LibraryToolbarProps } from './LibraryToolbar.types';
import styles from './LibraryToolbar.module.css';

function getDirectionText(sortBy: LibrarySortBy, sortOrder: 'asc' | 'desc') {
  if (sortBy === 'name') {
    return sortOrder === 'asc'
      ? { label: 'А → Я', title: 'За алфавітом (А → Я)' }
      : { label: 'Я → А', title: 'У зворотному порядку (Я → А)' };
  }

  return sortOrder === 'desc'
    ? { label: '↓ Новіші', title: 'Спочатку новіші' }
    : { label: '↑ Старіші', title: 'Спочатку старіші' };
}

export function LibraryToolbar({
  searchTerm,
  onSearchChange,
  onClearSearch,
  sortBy,
  onSortByChange,
  sortOrder,
  onToggleSortOrder,
  isLikedTab = false,
}: LibraryToolbarProps) {
  const primarySortValue: LibrarySortBy = isLikedTab ? 'likedAt' : 'updatedAt';
  const primarySortLabel = isLikedTab ? 'За додаванням' : 'За оновленням';
  const isPrimarySortActive =
    sortBy === primarySortValue || (!isLikedTab && sortBy === 'likedAt') || (isLikedTab && sortBy === 'updatedAt');

  const direction = getDirectionText(sortBy, sortOrder);

  return (
    <div className={styles.toolbar}>
      <SearchInput
        value={searchTerm}
        onChange={onSearchChange}
        onClear={onClearSearch}
        placeholder="Пошук у бібліотеці..."
        maxWidth={340}
      />

      <div className={styles.sortControls} aria-label="Сортування вікторин">
        <div className={styles.sortTabs} role="group" aria-label="Критерій сортування">
          <button
            type="button"
            aria-pressed={isPrimarySortActive}
            className={`${styles.sortTabButton} ${isPrimarySortActive ? styles.isActive : ''}`}
            onClick={() => onSortByChange(primarySortValue)}
          >
            {isLikedTab ? <HeartIcon size={12} /> : <ClockIcon size={13} />}
            <span>{primarySortLabel}</span>
          </button>

          <button
            type="button"
            aria-pressed={sortBy === 'createdAt'}
            className={`${styles.sortTabButton} ${sortBy === 'createdAt' ? styles.isActive : ''}`}
            onClick={() => onSortByChange('createdAt')}
          >
            <CalendarIcon size={13} />
            <span>За створенням</span>
          </button>

          <button
            type="button"
            aria-pressed={sortBy === 'name'}
            className={`${styles.sortTabButton} ${sortBy === 'name' ? styles.isActive : ''}`}
            onClick={() => onSortByChange('name')}
          >
            <span>За назвою</span>
          </button>
        </div>

        <button
          type="button"
          className={styles.directionBtn}
          onClick={onToggleSortOrder}
          title={direction.title}
          aria-label={direction.title}
        >
          <span>{direction.label}</span>
        </button>
      </div>
    </div>
  );
}
