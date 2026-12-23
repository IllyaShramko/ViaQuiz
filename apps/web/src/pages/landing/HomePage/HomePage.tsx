import {
  HeroSection,
  QuizzesSection,
  FeaturesSection,
  HowItWorksSection,
  CtaSection,
  Footer,
} from '../../../modules/home/ui';
import styles from './HomePage.module.css';

export function HomePage() {
  return (
    <div className={styles.page}>
      <HeroSection />
      <QuizzesSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CtaSection />
      <Footer />
    </div>
  );
}
