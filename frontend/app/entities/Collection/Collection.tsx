'use client';
import React, { useState } from 'react';
import Filter from '@/entities/Filter/Filter';
import Topic from '@/entities/Topic/Topic';
import styles from './Collection.module.css';
import { topics } from '@/shared/utils/db';

const Collection: React.FC = () => {
  const [item, setItem] = useState(topics[0]);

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
