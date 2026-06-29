import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import stylesTypography from '@/shared/styles/typography.module.css';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <Link href="/" className={styles.logo}>
          <Image
            src="/icons/logo-white.svg"
            width={56}
            height={56}
            alt="logo"
          />
          <span className={stylesTypography.titleFooter}>study</span>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
