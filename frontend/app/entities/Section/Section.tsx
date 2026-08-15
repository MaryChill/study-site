import React from 'react';
import stylesTypography from '@/shared/styles/typography.module.css';
import styles from './Section.module.css';
interface SectionProps {
  children: React.ReactNode;
  title: string;
}
const Section: React.FC<SectionProps> = ({ children, title }) => {
  return (
    <section className={styles.section}>
      <div className="container">
        <h1 className={stylesTypography.titleMain}>{title}</h1>
      </div>
      <div className={styles.wrapper}>{children}</div>
    </section>
  );
};

export default Section;
