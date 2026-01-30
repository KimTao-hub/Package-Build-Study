# dev-server.js 详解

## dev-server.js 的作用

### 1. **静态文件服务**
- 提供构建后的前端文件（HTML、JS、CSS、图片等）
- 类似于 nginx 或 Apache，但专门用于开发环境
- 监听在 `http://localhost:5173`

### 2. **文件监视和自动构建**
- 监听源代码文件的变化
- 当文件改变时，自动触发 esbuild 重新构建
- 实现热重载功能

### 3. **开发体验优化**
- 设置正确的 MIME 类型
- 禁用缓存（确保看到最新代码）
- 支持 CORS

## 关键代码解析

```javascript
// 启动 HTTP 服务器
const server = createServer(async (req, res) => {
  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = join(process.cwd(), 'dist', filePath);
  await serveFile(res, filePath);
});

// 启动文件监视的构建进程
async function build() {
  const buildProcess = spawn('node', ['esbuild.config.js', '--watch'], {
    stdio: 'inherit',
    shell: true
  });
}
```

## 与后端接口的区别

| 特性 | dev-server.js | 后端接口 |
|------|---------------|----------|
| **用途** | 提供静态前端文件 | 处理业务逻辑和数据库 |
| **端口** | 5173（前端） | 通常 3000、8080 等 |
| **协议** | HTTP（静态文件） | HTTP API（动态数据） |
| **数据** | 返回 HTML/JS/CSS | 返回 JSON 数据 |
| **功能** | 文件服务 + 热重载 | 数据处理 + 业务逻辑 |

## 实际工作流程

```
开发流程：
1. 修改源代码 (src/*.tsx)
2. esbuild 监视到变化
3. 自动重新构建到 dist/
4. 浏览器刷新（或自动更新）
5. dev-server.js 提供新的文件
```

## 如果需要后端接口

如果你需要后端 API，你需要：

1. **创建单独的后端服务**（例如 Express、Fastify、NestJS）
2. **使用不同的端口**（例如 3000）
3. **配置代理**（在开发服务器中代理 API 请求）

例如，如果你想添加后端 API：

```javascript
// 后端服务器示例（backend.js）
import express from 'express';
const app = express();

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(3000, () => {
  console.log('Backend server running on port 3000');
});
```

然后在 dev-server.js 中添加代理，或者使用 nginx 反向代理。

## 总结

- **dev-server.js** = 前端开发服务器（静态文件 + 热重载）
- **后端接口** = 需要单独创建（API + 数据库）
- 两者配合使用：前端调用后端 API 获取数据

你的项目目前只有前端部分，如果需要后端功能，需要另外创建后端服务。
