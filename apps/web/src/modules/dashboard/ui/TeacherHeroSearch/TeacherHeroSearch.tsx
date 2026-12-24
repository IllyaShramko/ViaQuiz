import { useEffect, useRef } from 'react';
import type { TeacherHeroSearchProps } from './TeacherHeroSearch.types';
import styles from './TeacherHeroSearch.module.css';

export function TeacherHeroSearch({
  title = 'Каталог вікторин',
  placeholder = 'Пошук за назвою або темою',
  searchTerm,
  onSearchChange,
  onClear,
}: TeacherHeroSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus search when pressing "/" outside editable controls
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section className={styles['teacher-hero-search']}>
      <h2 className={styles['teacher-hero-search__title']}>{title}</h2>

      <div className={styles['teacher-search-box']}>
        <svg
          className={styles['teacher-search-icon']}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          ref={inputRef}
          type="search"
          aria-label={placeholder}
          className={styles['teacher-search-input']}
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              if (searchTerm) {
                onClear();
              } else {
                e.currentTarget.blur();
              }
            }
          }}
        />

        {searchTerm ? (
          <button
            type="button"
            className={styles['teacher-search-clear-btn']}
            onClick={onClear}
            aria-label="Очистити пошук"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        ) : (
          <kbd className={styles['teacher-search-keycap']} aria-hidden="true">/</kbd>
        )}
      </div>
    </section>
  );
}
