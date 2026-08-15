import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Nav.module.css';
import stylesTypography from '@/shared/styles/typography.module.css';

const Nav: React.FC = () => {
  return (
    <nav className={styles.nav}>
      <Link href="/frontend/public" className={styles.logo}>
        <Image
          src="/icons/logo.svg"
          alt="logo"
          className={styles.logoIcon}
          width={44}
          height={44}
        />
        <span className={stylesTypography.title}>study</span>
      </Link>
      <ul className={styles.list}>
        <li className={styles.listItem}>
          <Link className={stylesTypography.accentText} href="/about">
            About me
          </Link>
        </li>
        <li className={styles.listItem}>
          <Link
            className={stylesTypography.accentText}
            href="https://github.com/MaryChill"
            target="_blank"
          >
            GitHub
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
