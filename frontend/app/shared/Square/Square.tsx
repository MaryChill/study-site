import React from 'react';
import styles from './Square.module.css';
import stylesTypography from '@/shared/styles/typography.module.css';

interface SquareProps {
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
  title?: string;
}
const Square: React.FC<SquareProps> = ({
  children,
  width = 'auto',
  height = 'auto',
  title,
}) => {
  return (
    <div style={{ width, height }} className={styles.square}>
      {title && <span className={stylesTypography.accentText}>{title}</span>}
      <div className={styles.wrapper}>{children}</div>
    </div>
  );
};

export default Square;
