import React from 'react';
import styles from './ScssExample.module.scss';

const ScssExample: React.FC = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.header}>SCSS Module 示例</h2>
      <div className={styles.content}>
        <p>这是一个使用 SCSS Module 的组件示例，支持 SCSS 的所有特性。</p>
        <p>包括：变量、嵌套、混合、继承等。</p>
        <button className={styles.button}>SCSS 按钮</button>
      </div>
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>卡片标题</h3>
        <p className={styles.cardContent}>
          这是一个使用 SCSS 嵌套语法的卡片组件。
          SCSS Module 会自动为类名生成唯一的哈希值，避免样式冲突。
        </p>
      </div>
    </div>
  );
};

export default ScssExample;
