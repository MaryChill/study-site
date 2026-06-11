import Link from 'next/link';
import React from 'react';
import stylesTypography from '@/styles/typography.module.css';
import Button from '@/shared/Button/Button';

const NotFound: React.FC = () => {
  return (
    <div className="container">
      <div className="wrapper">
        <Button style="notFoundButton">
          <Link href="/" className={stylesTypography.subtitle}>
            Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
