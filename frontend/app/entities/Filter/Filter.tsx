'use client';
import React from 'react';
import articles from '@/shared/utils/db';
import { articlesItem } from '@/shared/types/types';
import styles from './Filter.module.css';
import stylesTypography from '@/shared/styles/typography.module.css';
import clsx from 'clsx';

interface FilterProps {
  activeItem: articlesItem;
  setItem: React.Dispatch<React.SetStateAction<articlesItem>>;
}
const Filter: React.FC<FilterProps> = ({ setItem, activeItem }) => {
  return (
    <ul className={styles.filter}>
      {articles.map((el) => (
        <li key={el.id}>
          <button
            className={clsx(
              styles.button,
              stylesTypography.accentText,
              activeItem === el && styles.buttonActive,
            )}
            onClick={() => setItem(el)}
          >
            {el.name}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Filter;
