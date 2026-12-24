import { Link } from 'react-router-dom';
import heroScene from '../../../../../assets/landing-hero-scene.jpg';
import { useLocale } from '../../../../../shared/i18n/useLocale';
import { HeroCodeForm } from '../HeroCodeForm';
import { HeroPreview } from '../HeroPreview';
import type { HeroSectionProps } from './HeroSection.types';
import styles from './HeroSection.module.css';

export function HeroSection({ onEnterCode }: HeroSectionProps) {
  const { t } = useLocale();

  return (
    <section className={styles.hero}>
      <div className={styles.sceneWrap} aria-hidden="true">
        <img
          src={heroScene}
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
          className={styles.sceneImage}
        />
        <div className={styles.sceneScrim} />
      </div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>{t('hero.title')}</h1>
          <p className={styles.subtitle}>{t('hero.subtitle')}</p>
          <div className={styles.actions}>
            <Link to="/register" className={styles.primaryAction}>
              {t('hero.cta')}
            </Link>
            <HeroCodeForm onSubmitCode={onEnterCode} />
          </div>
        </div>

        <div className={styles.previewWrap}>
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
