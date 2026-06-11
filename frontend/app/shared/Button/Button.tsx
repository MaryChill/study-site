import React from 'react';
import styles from './Button.module.css';
import clsx from 'clsx';

interface ButtonProps {
  children: React.ReactNode;
  style?: string;
}
const Button: React.FC<ButtonProps> = ({ children, style }) => {
  return <button className={clsx(styles.button, style)}>{children}</button>;
};

export default Button;
