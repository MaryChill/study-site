'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import stylesTypography from '@/shared/styles/typography.module.css';
import clsx from 'clsx';
import styles from './Topic.module.css';

interface TopicProps {
  items: string[];
}

const Topic: React.FC<TopicProps> = ({ items }) => {
  const [search, setSearch] = useState('');

  const sortedArticles = useMemo(() => {
    return items.filter((el) =>
      el.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, items]);

  return (
    <div className={styles.topic}>
      <input
        className={stylesTypography.input}
        onChange={(e) => setSearch(e.target.value)}
        value={search}
      />
      <div className={styles.wrapper}>
        {sortedArticles.map((el) => (
          <Link
            href={`topic/${el.toLowerCase()}`}
            key={el}
            className={styles.topicItem}
          >
            <span className={clsx(stylesTypography.subtitle, styles.subtitle)}>
              {el}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Topic;
