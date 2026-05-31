'use client';
import React, { useState } from 'react';
import Filter from '@/components/Filter/Filter';
import Topic from '@/components/Topic/Topic';
import styles from './Collection.module.css';
import articles from '@/utils/db';

const Collection: React.FC = () => {
  const [item, setItem] = useState(articles[0]);

  return (
    <article>
      <div className="container"></div>
      <div className={styles.collection}>
        <Filter activeItem={item} setItem={setItem} />
        <Topic items={item.items} />
      </div>
    </article>
  );
};

export default Collection;
