import React from 'react';

// 故意使用any类型，测试TypeScript配置是否生效
const TestAny: React.FC = () => {
  // 这行代码应该会导致TypeScript错误
  const testVar: any = 'test';
  
  return (
    <div>
      <h1>Test Any Type</h1>
      <p>{testVar}</p>
    </div>
  );
};

export default TestAny;
