# CSS Module 和 SCSS Module 使用指南

## 概述

本项目已配置支持 CSS Module 和 SCSS Module，可以让你在 React 组件中使用局部作用域的样式，避免全局样式冲突。

## 文件命名规范

- **CSS Module**: 使用 `.module.css` 扩展名
- **SCSS Module**: 使用 `.module.scss` 扩展名



### 1. SCSS Module

**创建样式文件** (`ScssExample.module.scss`):
```scss
$primary-color: #1890ff;
$hover-color: #40a9ff;

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;

  .header {
    color: $primary-color;
    text-align: center;
    margin-bottom: 20px;
  }
}

.button {
  background-color: $primary-color;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: $hover-color;
    transform: translateY(-2px);
  }
}
```

**在组件中使用** (`index.tsx`):
```tsx
import React from 'react';
import styles from './ScssExample.module.scss';

const ScssExample: React.FC = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.header}>SCSS Module 示例</h2>
      <button className={styles.button}>SCSS 按钮</button>
    </div>
  );
};

export default ScssExample;
```

## 类名转换规则

配置使用 `camelCase` 转换规则：

```scss
// SCSS 中使用 kebab-case
.my-class-name {
  // ...
}

// TypeScript 中使用 camelCase
<div className={styles.myClassName} />
```

## 开发模式 vs 生产模式

### 开发模式
- 类名格式: `[name]__[local]__[hash:base64:5]`
- 示例: `Example__container__a1b2c`
- 便于调试和开发

### 生产模式
- 类名格式: `[hash:base64:5]`
- 示例: `a1b2c`
- 更短的类名，减小文件大小

## SCSS 特性支持

SCSS Module 支持所有 SCSS 特性：

### 1. 变量
```scss
$primary-color: #1890ff;
$font-size: 16px;

.container {
  color: $primary-color;
  font-size: $font-size;
}
```

### 2. 嵌套
```scss
.card {
  padding: 20px;
  
  .title {
    font-size: 18px;
  }
  
  .content {
    color: #333;
  }
}
```

### 3. 混合 (Mixins)
```scss
@mixin button-style($bg-color) {
  background-color: $bg-color;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.button {
  @include button-style(#1890ff);
}
```

### 4. 继承
```scss
.base-button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
}

.primary-button {
  @extend .base-button;
  background-color: #1890ff;
  color: white;
}
```

### 5. 函数
```scss
@function calculate-width($columns) {
  @return $columns * 100px;
}

.container {
  width: calculate-width(3);
}
```

## 动态类名

如果需要动态类名，可以使用 `clsx` 或 `classnames` 库：

```tsx
import React from 'react';
import styles from './Example.module.css';
import clsx from 'clsx';

const Example: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  return (
    <div className={clsx(styles.container, isActive && styles.active)}>
      <h2 className={styles.header}>动态类名示例</h2>
    </div>
  );
};
```

## 与 Ant Design 结合使用

CSS Module 可以与 Ant Design 组件完美配合：

```tsx
import React from 'react';
import { Button, Card } from 'antd';
import styles from './Example.module.css';

const Example: React.FC = () => {
  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <h2 className={styles.title}>Ant Design + CSS Module</h2>
        <Button type="primary" className={styles.button}>
          点击我
        </Button>
      </Card>
    </div>
  );
};
```

## 注意事项

1. **文件命名**: 必须使用 `.module.css` 或 `.module.scss` 扩展名
2. **导入方式**: 使用 `import styles from './xxx.module.css'`
3. **类名访问**: 使用 `styles.className` 访问类名
4. **全局样式**: 如果需要全局样式，使用普通的 `.css` 或 `.scss` 文件
5. **类型安全**: TypeScript 会自动推断样式对象的类型

## 示例项目

项目中包含以下示例：

- `src/components/Example/` - CSS Module 示例
- `src/components/ScssExample/` - SCSS Module 示例
- `src/components/Seacch/` - 实际项目中的 SCSS Module 使用

## 构建配置

CSS Module 和 SCSS Module 的配置位于 `esbuild.config.js`：

```javascript
cssModulesPlugin({
  localsConvention: 'camelCase',
  generateScopedName: isProduction 
    ? '[hash:base64:5]' 
    : '[name]__[local]__[hash:base64:5]'
})
```

## esbuild 打包编译时的 CSS 处理流程

### 1. 文件识别与分类

esbuild 根据文件扩展名自动识别不同类型的样式文件：

```javascript
loader: {
  '.css': 'css',              // 普通 CSS 文件
  '.module.css': 'css',       // CSS Module 文件
  '.scss': 'css',             // 普通 SCSS 文件
  '.module.scss': 'css',      // SCSS Module 文件
}
```

**处理逻辑**：
- `.css` - 全局 CSS，不进行作用域隔离
- `.module.css` - CSS Module，自动生成唯一类名
- `.scss` - 全局 SCSS，先编译为 CSS，然后作为全局样式
- `.module.scss` - SCSS Module，先编译为 CSS，然后生成唯一类名

### 2. SCSS 编译处理

对于 `.scss` 和 `.module.scss` 文件，首先通过 `sassPlugin` 进行编译：

```javascript
sassPlugin({
  type: 'css-text', // 将 SCSS 编译为 CSS 文本
  sourceMap: !isProduction // 开发模式生成 source map
})
```

**编译过程**：
```
SCSS 源文件
    ↓
解析 SCSS 语法（变量、嵌套、混合等）
    ↓
编译为标准 CSS
    ↓
生成 CSS 文本字符串
    ↓
如果是 .module.scss，传递给 CSS Module 插件
    ↓
如果是 .scss，直接作为全局 CSS
```

**SCSS 特性处理示例**：
```scss
// 输入 SCSS
$primary-color: #1890ff;

.container {
  background-color: $primary-color;
  
  .header {
    color: #333;
  }
}

// 编译后的 CSS
.container {
  background-color: #1890ff;
}
.container .header {
  color: #333;
}
```

### 3. CSS Module 处理

对于 `.module.css` 和编译后的 `.module.scss`，通过 `cssModulesPlugin` 处理：

```javascript
cssModulesPlugin({
  localsConvention: 'camelCase',  // 类名转换为 camelCase
  generateScopedName: isProduction 
    ? '[hash:base64:5]' 
    : '[name]__[local]__[hash:base64:5]'
})
```

**处理过程**：
```
CSS Module 文件
    ↓
解析 CSS 类名
    ↓
生成唯一的作用域类名
    ↓
创建样式对象（TypeScript 类型安全）
    ↓
导出样式对象供组件使用
```

**类名生成示例**：

开发模式：
```css
/* 输入 */
.container { ... }
.my-button { ... }

/* 输出 */
.Example__container__a1b2c { ... }
.Example__myButton__c3d4e { ... }
```

生产模式：
```css
/* 输入 */
.container { ... }
.my-button { ... }

/* 输出 */
.a1b2c { ... }
.c3d4e { ... }
```

### 4. 类名转换规则

`localsConvention: 'camelCase'` 配置将 kebab-case 转换为 camelCase：

```scss
// SCSS 中使用 kebab-case
.my-class-name { ... }
.another-class { ... }

// TypeScript 中使用 camelCase
<div className={styles.myClassName} />
<div className={styles.anotherClass} />
```

**转换规则**：
- `my-class-name` → `myClassName`
- `another-class` → `anotherClass`
- `some-other-class-name` → `someOtherClassName`

### 5. 代码打包与注入

esbuild 将处理后的 CSS 代码打包到最终的 bundle.js 中：

```javascript
bundle: true,                  // 打包所有依赖
outfile: 'dist/bundle.js',     // 输出到单个文件
```

**打包过程**：
```
1. 收集所有样式文件
2. 编译 SCSS 为 CSS
3. 为 CSS Module 生成唯一类名
4. 将 CSS 转换为 JavaScript 模块
5. 创建样式注入代码
6. 打包到 bundle.js
```

**运行时注入**：
```javascript
// esbuild 生成的注入代码
const styles = {
  container: "Example__container__a1b2c",
  header: "Example__header__b3c4d"
};

// 创建 style 标签并注入
const style = document.createElement('style');
style.textContent = `.Example__container__a1b2c { ... }`;
document.head.appendChild(style);
```

### 6. 压缩与优化

生产模式下，esbuild 对 CSS 进行压缩：

```javascript
minify: isProduction,              // 启用压缩
minifyWhitespace: isProduction,    // 压缩空白字符
minifyIdentifiers: isProduction,    // 压缩标识符
minifySyntax: isProduction,        // 压缩语法
```

**压缩示例**：

开发模式：
```css
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  color: #1890ff;
  text-align: center;
}
```

生产模式：
```css
.container{max-width:600px;margin:0 auto;padding:20px}.header{color:#1890ff;text-align:center}
```

**压缩效果**：
- 移除所有空白字符和换行
- 移除注释
- 优化选择器
- 合并相同的样式规则

### 7. Source Map 生成

开发模式下生成 source map 便于调试：

```javascript
sourcemap: !isProduction
```

**Source Map 作用**：
- 将压缩后的代码映射回原始源代码
- 在浏览器开发者工具中显示原始样式
- 支持断点调试
- 显示原始文件名和行号

### 8. 完整处理流程图

```
源文件 (.css/.module.css/.scss/.module.scss)
    ↓
[文件识别]
    ↓
┌─────────────┬──────────────┐
│ .css        │ .module.css  │
│ .scss       │ .module.scss │
└─────────────┴──────────────┘
    ↓                 ↓
[SCSS 编译]    [SCSS 编译]
    ↓                 ↓
[全局 CSS]    [CSS Module 处理]
    ↓                 ↓
    └────────┬────────┘
             ↓
      [代码打包]
             ↓
      [压缩优化] (生产模式)
             ↓
      [生成 Source Map] (开发模式)
             ↓
      [注入到 bundle.js]
             ↓
      [运行时动态注入样式]
```

### 9. 实际示例

**输入文件** (`Example.module.scss`)：
```scss
$primary-color: #1890ff;

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background-color: $primary-color;
}

.header {
  color: white;
  text-align: center;
}
```

**组件代码** (`index.tsx`)：
```tsx
import React from 'react';
import styles from './Example.module.scss';

const Example: React.FC = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.header}>标题</h2>
    </div>
  );
};
```

**打包后的结果**：

开发模式：
```javascript
const styles = {
  container: "Example__container__a1b2c",
  header: "Example__header__c3d4e"
};

// 注入的样式
const style = `.Example__container__a1b2c{max-width:600px;margin:0 auto;padding:20px;background-color:#1890ff}.Example__header__c3d4e{color:#fff;text-align:center}`;
```

生产模式：
```javascript
const styles = {
  container: "a1b2c",
  header: "c3d4e"
};

// 注入的样式（压缩）
const style = `.a1b2c{max-width:600px;margin:0 auto;padding:20px;background-color:#1890ff}.c3d4e{color:#fff;text-align:center}`;
```

### 10. 性能优化

esbuild 的 CSS 处理提供了多种性能优化：

| 优化项 | 开发模式 | 生产模式 | 说明 |
|--------|---------|---------|------|
| 代码压缩 | ❌ | ✅ | 移除空白和注释 |
| 类名哈希 | 长格式 | 短格式 | 生产模式使用更短的类名 |
| Source Map | ✅ | ❌ | 开发模式便于调试 |
| Tree Shaking | ✅ | ✅ | 移除未使用的样式 |
| 代码分割 | ❌ | ✅ | 按需加载样式 |

### 11. 与传统 CSS 的对比

| 特性 | 传统 CSS | CSS Module | SCSS Module |
|------|---------|-----------|-------------|
| 作用域 | 全局 | 局部 | 局部 |
| 类名冲突 | 可能 | 不可能 | 不可能 |
| 变量支持 | ❌ | ❌ | ✅ |
| 嵌套支持 | ❌ | ❌ | ✅ |
| 混合支持 | ❌ | ❌ | ✅ |
| 类型安全 | ❌ | ✅ | ✅ |
| 可维护性 | 低 | 高 | 高 |

### 12. 调试技巧

**查看生成的类名**：
```tsx
import React from 'react';
import styles from './Example.module.scss';

const Example: React.FC = () => {
  console.log(styles); // 查看生成的类名对象
  return <div className={styles.container}>内容</div>;
};
```

**浏览器开发者工具**：
1. 打开开发者工具
2. 选择 Elements 面板
3. 查看元素的 class 属性
4. 开发模式显示：`class="Example__container__a1b2c"`
5. 生产模式显示：`class="a1b2c"`

**Source Map 调试**：
1. 开发模式下，样式会映射到原始源文件
2. 在 Sources 面板中可以查看原始 SCSS 文件
3. 断点调试可以定位到原始代码行

## 故障排除

### 问题：样式不生效
- 检查文件扩展名是否为 `.module.css` 或 `.module.scss`
- 确保正确导入了样式文件
- 检查类名是否使用 `styles.className` 的形式

### 问题：类名冲突
- CSS Module 会自动生成唯一的类名
- 如果仍有冲突，检查是否使用了全局样式

### 问题：SCSS 语法错误
- 检查 SCSS 语法是否正确
- 确保嵌套、变量等使用正确

## 总结

CSS Module 和 SCSS Module 提供了强大的样式隔离能力，让你可以：

- 避免全局样式冲突
- 使用 SCSS 的高级特性
- 获得更好的开发体验
- 保持代码的可维护性

在项目中推荐使用 CSS Module 或 SCSS Module 来管理组件样式。
