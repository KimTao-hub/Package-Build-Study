import React from 'react';
import styles from './Example.module.css';

const Example: React.FC = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.header}>dssdfCSS Module 示例</h2>
      <div className={styles.content}>
        <p>这是一个使用 CSS Module 的组件示例。</p>
        <button className={styles.button}>点击我</button>
      </div>
    </div>
  );
};

export default Example;
