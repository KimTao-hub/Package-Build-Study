import React from 'react';

const TestComponent: React.FC = () => {
  console.log('TestComponent 渲染了 - ESBuild 热重载测试');
  return (
    <div style={{ padding: '20px', backgroundColor: 'lightgreen' }}>
      <h1>测试组件 - ESBuild 热重载测试1233</h1>
      <p>如果你能看到这个，说明 React 正常工作</p>
      <p>当前时间：{new Date().toLocaleTimeString()}</p>
    </div>
  );
};

export default TestComponent;