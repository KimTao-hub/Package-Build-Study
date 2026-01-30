import esbuild from 'esbuild';
import pkg from '@esbuild-plugins/node-modules-polyfill';
import { sassPlugin } from 'esbuild-sass-plugin';
import cssModulesPlugin from 'esbuild-plugin-css-modules';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const { NodeModulesPolyfillPlugin } = pkg;

const isProduction = process.env.NODE_ENV === 'production';
const isWatch = process.argv.includes('--watch');

function copyHtml() {
  const sourceHtml = join(process.cwd(), 'index.html');
  const targetDir = join(process.cwd(), 'dist');
  const targetHtml = join(targetDir, 'index.html');

  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }

  if (existsSync(sourceHtml)) {
    writeFileSync(targetHtml, readFileSync(sourceHtml, 'utf-8'));
    console.log('📄 Copied index.html to dist/');
  }
}

const buildOptions = {
  entryPoints: ['src/index.tsx'],
  bundle: true,
  outfile: 'dist/bundle.js',
  sourcemap: !isProduction,
  minify: isProduction,
  minifyWhitespace: isProduction,
  minifyIdentifiers: isProduction,
  minifySyntax: isProduction,
  treeShaking: true,
  target: 'es2015',
  format: 'esm',
  jsx: 'automatic',
  jsxImportSource: 'react',
  loader: {
    '.ts': 'ts',
    '.tsx': 'tsx',
    '.js': 'js',
    '.jsx': 'jsx',
    '.module.css': 'css',
    '.module.scss': 'css',
    '.css': 'css',
    '.scss': 'css',
    '.png': 'dataurl',
    '.jpg': 'dataurl',
    '.jpeg': 'dataurl',
    '.gif': 'dataurl',
    '.svg': 'dataurl',
    '.woff': 'file',
    '.woff2': 'file',
    '.ttf': 'file',
    '.eot': 'file'
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development')
  },
  external: [],
  plugins: [
    NodeModulesPolyfillPlugin(),
    sassPlugin({
      type: 'css-text',
      sourceMap: !isProduction
    }),
    cssModulesPlugin({
      localsConvention: 'camelCase',
      generateScopedName: isProduction 
        ? '[hash:base64:5]' 
        : '[name]__[local]__[hash:base64:5]'
    })
  ],
  logLevel: 'info',
  color: true,
  metafile: isProduction,
  assetNames: 'assets/[name]-[hash]',
  chunkNames: 'chunks/[name]-[hash]',
  publicPath: '/',
  drop: isProduction ? ['console', 'debugger'] : []
};

async function build() {
  try {
    console.log(`🚀 Building in ${isProduction ? 'production' : 'development'} mode...`);
    console.log(`📦 Target: ES2015+`);
    console.log(`🎨 CSS: ${isProduction ? 'Minified' : 'Unminified'}`);
    console.log(`🗜️  JS: ${isProduction ? 'Minified' : 'Unminified'}`);
    console.log('');
    
    copyHtml();
    
    if (isWatch) {
      const ctx = await esbuild.context(buildOptions);
      await ctx.watch();
      console.log('✅ Build completed successfully!');
      console.log('👀 Watching for changes...');
    } else {
      const result = await esbuild.build(buildOptions);
      
      if (isProduction && result.metafile) {
        console.log('');
        console.log('📊 Build statistics:');
        const outputs = Object.keys(result.metafile.outputs);
        console.log(`   Generated ${outputs.length} files`);
        console.log('');
        
        let totalSize = 0;
        for (const output of outputs) {
          const size = result.metafile.outputs[output].bytes;
          totalSize += size;
          console.log(`   📄 ${output}: ${(size / 1024).toFixed(2)} KB`);
        }
        console.log('');
        console.log(`   📦 Total size: ${(totalSize / 1024).toFixed(2)} KB`);
      }
      
      console.log('');
      console.log('✅ Build completed successfully!');
    }
  } catch (error) {
    console.error('');
    console.error('❌ Build failed:', error);
    process.exit(1);
  }
}

build();