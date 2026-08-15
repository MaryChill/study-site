import Square from '@/shared/Square/Square';
import stylesTypography from '@/shared/styles/typography.module.css';
import React from 'react';
import styles from './TasksPull.module.css';

const TasksPull: React.FC = () => {
  return (
    <div className={styles.tasksPull}>
      <Square width={400} height={200} title="sinxron">
        <button>console.log()</button>
        <button>function()</button>
      </Square>
      <Square width={400} height={200} title="microtasks">
        <button>Promise.then()</button>
        <button>fetch()</button>
        <button>MutationObserver</button>
      </Square>
      <Square width={400} height={200} title="macrotasks">
        <button>setTimeout</button>
        <button>setInterval</button>
      </Square>
    </div>
  );
};
export default TasksPull;
