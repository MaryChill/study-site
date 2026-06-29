import Link from 'next/link';
import React from 'react';
import stylesTypography from '@/shared/styles/typography.module.css';
import Button from '@/shared/Button/Button';

const NotFound: React.FC = () => {
  return (
    <html lang="ru">
      <body>
        <main>
          <div className="container">
            <div className="wrapper">
              <Button style="notFoundButton">
                <Link href="/" className={stylesTypography.subtitle}>
                  Home
                </Link>
              </Button>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
};

export default NotFound;
