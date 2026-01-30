import React from 'react';
import { Button, DatePicker, Input } from 'antd';
import styles from './index.module.scss';

const Search: React.FC = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>React + TypeScript + Ant Design + CSS Modules</h1>
      <div className={styles.form}>
        <Input placeholder="请输入内容" style={{ width: 300, marginRight: 10 }} />
        <DatePicker style={{ marginRight: 10 }} />
        <Button type="primary">提交</Button>
      </div>
    </div>
  );
};

export default Search;
