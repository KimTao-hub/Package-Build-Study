import { spawn } from 'child_process';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';

const PORT = process.env.PORT || 5173;
const HOST = process.env.HOST || 'localhost';

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject'
};

async function getMimeType(filePath) {
  const ext = extname(filePath).toLowerCase();
  return MIME_TYPES[ext] || 'application/octet-stream';
}

async function serveFile(res, filePath) {
  try {
    const content = await readFile(filePath);
    const mimeType = await getMimeType(filePath);
    res.writeHead(200, { 
      'Content-Type': mimeType,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    } else {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal Server Error');
    }
  }
}

function startServer() {
  const server = createServer(async (req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = join(process.cwd(), 'dist', filePath);

    await serveFile(res, filePath);
  });

  server.listen(PORT, HOST, () => {
    console.log(`🚀 Development server running at http://${HOST}:${PORT}/`);
    console.log(`📁 Serving files from: ${join(process.cwd(), 'dist')}`);
  });

  return server;
}

async function build() {
  return new Promise((resolve, reject) => {
    const buildProcess = spawn('node', ['esbuild.config.js', '--watch'], {
      stdio: 'inherit',
      shell: true
    });

    buildProcess.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Build process exited with code ${code}`));
    });
  });
}

async function main() {
  console.log('🔨 Starting development build...');
  
  const server = startServer();
  
  await build();

  console.log('👀 Watching for file changes...');
  console.log('Press Ctrl+C to stop');

  process.on('SIGINT', () => {
    console.log('\n🛑 Stopping development server...');
    server.close();
    process.exit(0);
  });
}

main().catch(error => {
  console.error('❌ Error starting development server:', error);
  process.exit(1);
});