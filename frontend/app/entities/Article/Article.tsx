import React from 'react';
import stylesTypography from '@/shared/styles/typography.module.css';
import styles from './Article.module.css';
interface ArticleProps {
  children: React.ReactNode;
  title: string;
}
const Article: React.FC<ArticleProps> = ({ children, title }) => {
  return (
    <article>
      <div className="container">
        <div>
          <h4 className={stylesTypography.title}>{title}</h4>
        </div>
        <div className={styles.wrapper}>{children}</div>
      </div>
    </article>
  );
};

export default Article;
