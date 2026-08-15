import React from 'react';
import styles from './Circle.module.css';

interface CircleProps {
  children: React.ReactNode;
  width?: number | string;
  height?: number | string;
}
const Circle: React.FC<CircleProps> = ({
  children,
  width = 'auto',
  height = 'auto',
}) => {
  return (
    <div style={{ width, height }} className={styles.circle}>
      {children}
    </div>
  );
};

export default Circle;
