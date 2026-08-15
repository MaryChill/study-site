import React from 'react';
import Image from 'next/image';
import stylesTypography from '@/shared/styles/typography.module.css';
import styles from './Cycle.module.css';
import clsx from 'clsx';

const Cycle: React.FC = () => {
  return (
    <div className={styles.cycle}>
      <Image
        className={styles.icon}
        src="/icons/cycle.svg"
        alt="event loop"
        width={160}
        height={160}
      />
      <span className={clsx(stylesTypography.accentText, styles.name)}>
        event loop
      </span>
    </div>
  );
};

export default Cycle;
