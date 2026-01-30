# 学习webpack打包过程

## 1. AIpromopt要求：
- 为一个基于React、TypeScript、Ant Design和CSS Modules技术栈的前端项目，生成一套完整的Webpack配置文件，该配置文件需包含开发环境和生产环境的差异化设置，
- 并对打包过程实施以下优化措施：代码分割、Tree Shaking、图片资源压缩、CSS提取与压缩、JS代码压缩、缓存策略配置、构建速度优化以及source map合理配置。
- 确保配置文件能够正确处理TypeScript文件的编译、React组件的解析、Ant Design的按需加载、CSS Modules、SCSS Module的作用域隔离以及各类静态资源的处理。

## 2. 过程
##### 2.1 代码分割
- 使用 splitChunks 配置，将第三方库、公共代码和Ant Design单独打包
- 生成不同的chunk文件，提高缓存利用率
##### 2.2  Tree Shaking
- 配置 babel-loader 的 import 插件，实现 Ant Design 的按需加载
- 生产环境下自动启用 Tree Shaking
##### 2.3  图片资源压缩
- 使用 webpack5 的 asset 模块类型，自动处理图片资源
- 小图片自动转换为 base64 编码，减少 HTTP 请求
##### 2.4 CSS提取与压缩
- 生产环境使用 MiniCssExtractPlugin 提取 CSS 到单独文件
- 使用 CssMinimizerPlugin 压缩 CSS
##### 2.5 JS代码压缩
- 使用 TerserWebpackPlugin 压缩 JavaScript 代码
- 移除 console 和 debugger 语句，减小打包体积
##### 2.6 缓存策略配置
- 使用 contenthash 命名文件，确保文件内容变化时才更新缓存
- 配置 runtimeChunk，避免因模块依赖变化导致缓存失效
##### 2.7 构建速度优化
- 开发环境禁用代码分割和压缩，提高构建速度
- 使用 webpack-merge 合并配置，减少重复代码
##### 2.8 source map合理配置
- 开发环境使用 cheap-module-source-map，提供较快的构建速度和较好的调试体验
- 生产环境使用 source-map，提供完整的源代码映射，便于调试
##### 2.9 其他特性
- 支持 TypeScript 文件的编译
- 支持 React 组件的解析
- 支持 Ant Design 的按需加载
- 支持 CSS Modules 的作用域隔离
- 支持各类静态资源的处理
- 配置路径别名，方便模块导入
- 配置 postcss，自动处理 CSS 兼容性
## 3. TS禁止any使用
- 配置了TypeScript和ESLint，禁止使用any类型
- TypeScript配置 ( tsconfig.json )：
  - 添加了 "noImplicitAny": true - 禁止隐式的any类型
  - 添加了 "strictNullChecks": true - 启用严格的空值检查
  - 添加了 "strictFunctionTypes": true - 启用严格的函数类型检查
- ESLint配置 (创建了 .eslintrc.js )：
  - 添加了 "@typescript-eslint/no-explicit-any": "error" - 禁止显式的any类型

## 4. package.json配置

``` json
 "scripts": {
    "start": "webpack serve --config webpack.dev.js",
    "build": "webpack --config webpack.prod.js",
    "build:analyze": "webpack --config webpack.prod.js --env analyze",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src --ext .ts,.tsx"
  },
```
```json
  npm run typecheck
  npm run lint  
```

## 5. Tsconfig.json
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "noImplicitAny": true,//禁止any
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}

``` 
## 6. .eslintrc.js
```js
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended'
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: {
      jsx: true
    },
    ecmaVersion: 12,
    sourceType: 'module'
  },
  plugins: [
    'react',
    '@typescript-eslint'
  ],
  rules: {
    '@typescript-eslint/no-explicit-any': 'error',//禁止any
    'react/react-in-jsx-scope': 'off'
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
};

```

## 7. webpack.common.js
- #### entry: 定义入口点。
- #### output: 定义输出位置和文件名。
  - Path
  - Filename
  - chunkFilename
  - clean
- #### resolve: 配置模块如何解析，比如解析ts、tsx、jsx等。
  - extensions: 自动解析确定的扩展名（如 ['.js', '.jsx', '.json']）。
  - alias: 创建 import/require 的别名，使模块引入更简单。
- #### module.rules:处理模块。
  - ##### js、ts：使用babel-loader
    - @babel/preset-env'、 @babel/preset-react、@babel/preset-typescript
    - @babel/preset-env：Babel 的核心预设，主要功能：
      - 根据目标浏览器/环境自动转换 ES6+ 语法为兼容的 ES5 代码
      - 支持按需加载 polyfill（通过 useBuiltIns 选项配置）
      - 自动检测目标环境，只转换需要的语法特性
    - @babel/preset-react：用于转化react的语法等
    - @babel/preset-typescript：处理 TypeScript 代码
    
  - ##### css:style-loader、css-loader、postcss-loader
    - miniCssExtractPlugin:将 CSS 提取到单独的文件中。它会为每个包含 CSS 的 JS 文件创建一个 CSS 文件。它支持 CSS 的按需加载和 SourceMaps。
    - postcss-loader是可以规范css样式，提高兼容性，比如自动添加前缀
  - ##### scss：style-loader、css-loader、postcss-loader、sass-loader
  - ##### 图片：type: 'asset'
  - ##### 字体：type:'asset/resource'

```js
    //使用格式：
    rules:[
    {
        test:/.xxx/,
        //排除路径
        excludes:{
        path：/node_modules/,
        },
        //使用什么loader
        use:{
        loader:'xxx',
        options:{}，
        }
    },
    //....
    ]
```

- #### plugins: 配置使用的插件实例数组。
  - HtmlWebpackPlugin
- ##### mode: 设置构建模式。
- ##### optimization: 优化配置（尤其在 production 模式下）。
  - splitChunks: 核心优化点。用于分离公共模块、第三方库（node_modules）到单独的 Chunk。
    - chunks: 'all' (最常用，同步异步都分割), 'async' (默认，只分割动态导入), 'initial' (只分割同步)。
    - minSize: 生成 Chunk 的最小体积（字节）。
    - minChunks: 模块被引用次数超过此值才被分割。
    - maxAsyncRequests: 按需加载时的最大并行请求数。
    - maxInitialRequests: 入口点的最大并行请求数。
    - automaticNameDelimiter: 生成名称的分隔符。
    - cacheGroups: 核心！ 定义如何分组模块。
      - test: 匹配模块路径 (/node_modules/) 或名称。
      - name: 生成的 Chunk 名称。
      - priority: 优先级（数值越大越优先）。
      - reuseExistingChunk: 是否复用已存在的 Chunk。
      - enforce: 忽略 minSize, minChunks 等限制
  - ##### runtimeChunk: 将运行时代码提取到单独的文件（利于缓存）。
  - ##### minimizer: 配置压缩器（覆盖默认压缩器）。
  - ##### usedExports/sideEffects: 开启 Tree Shaking 的关键配置（通常 mode: 'production' 已启用）。

```js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: {
    main: './src/index.tsx'
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].js',
    chunkFilename: '[name].[contenthash].chunk.js',
    clean: true
  },
  //配置模块如何解析
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  //module模块，解析模块，项目中的每一个文件（JS, CSS, 图片等）都是一个模块
  module: {
    rules: [
    //处理ts、tsx
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
          /*
            预设如何处理js和ts 
            @babel/preset-env：Babel 的核心预设，主要功能：polyfill，转换成es5
           @babel/preset-react：用于转化react的语法等
           @babel/preset-typescript：处理 TypeScript 代码
          */ 
            presets: [
              '@babel/preset-env',
              '@babel/preset-react',
              '@babel/preset-typescript'
            ],
            plugins: [
             /*
               plugins 配置是 babel-plugin-import 插件
               组件按需加载
             */
              ['import', {
                libraryName: 'antd', //要处理的库名
                libraryDirectory: 'es',//从哪个目录导入组件 
                style: true //是否自动导入样式
              }]
            ]
          }
        }
      },
      //处理样式模块：css\less\scss
      {
        //处理module.css,include
        test: /\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {  //处理module
                localIdentName: '[name]__[local]--[hash:base64:5]'
              }
            }
          },
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ['postcss-preset-env']
              }
            }
          }
        ],
        include: /\.module\.css$/
      },
      //处理普通css，exclude
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ['postcss-preset-env']
              }
            }
          }
        ],
        exclude: /\.module\.css$/
      },
      {
        test: /\.less$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'less-loader',
            options: {
              lessOptions: {
                javascriptEnabled: true,
                modifyVars: {
                  '@primary-color': '#1890ff'
                }
              }
            }
          }
        ]
      },
      //处理module.scss
       {
        test: /\.scss$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: {
                localIdentName: '[name]__[local]--[hash:base64:5]'
              }
            }
          },
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ['postcss-preset-env']
              }
            }
          },
          'sass-loader'
        ],
        include: /\.module\.scss$/
      },
      //处理普通scss
      {
        test: /\.scss$/,
        use: [
          'style-loader',
          'css-loader',
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ['postcss-preset-env']
              }
            }
          },
          'sass-loader'
        ],
        exclude: /\.module\.scss$/
      },
      //处理图片模块
      {
        test: /\.(png|jpg|jpeg|gif|svg)$/,
        type: 'asset',
        parser: {
          dataUrlCondition: {
            maxSize: 8192
          }
        },
        generator: {
          filename: 'assets/images/[name].[hash][ext]'
        }
      },
      //处理字体模块
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        type: 'asset/resource',
        generator: {
          filename: 'assets/fonts/[name].[hash][ext]'
        }
      }
    ]
  },
  //插件
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      favicon: './public/favicon.ico'
    })
  ],
  //优化配置
  optimization: {
    splitChunks: {
      chunks: 'all',
      cacheGroups: { //定义如何分组模块
        //处理node_modules
        vendor: {
          name: 'vendors',
          test: /[\\/]node_modules[\\/]/,
          priority: 10,
          chunks: 'initial'
        },
        common: {
          name: 'common',
          minChunks: 2,
          priority: 5,
          reuseExistingChunk: true
        }
      }
    },
    runtimeChunk: {
      name: 'runtime'
    }
  }
};
```

## 8. webpack.dev.js
- 开发环境禁用代码分割和压缩，提高构建速度
- devtool: 选择 source map 类型（开发环境常用 cheap-module-source-map）。
- devServer: 配置开发服务器

``` js
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'cheap-module-source-map', //设置source -map；类型
  devServer: {  //设置开发服务器
    static: {
      directory: './dist'
    },
    port: 3000,
    open: true,
    hot: true,
    compress: true,
    historyApiFallback: true,
    client: {
      overlay: {
        warnings: false,
        errors: true
      }
    }
  },
  //禁用优化
  optimization: {
    minimize: false,
    removeAvailableModules: false,
    removeEmptyChunks: false,
    splitChunks: false
  }
});
```


## 9. webpack.prod.js (生产环境)
- 针对css：MiniCssExtractPlugin.loader、css-loader、postcss-loader、sass-loader
- mini-css-extract-plugin：提取css到单独的文件
- terser-webpack-plugin： 压缩js
- css-minimizer-webpack-plugin： 压缩css

``` js

const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserWebpackPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = (env) => {
  // 复制common配置并修改必要的部分
  const config = {
    ...common,
    mode: 'production',
    devtool: 'source-map',
    module: {
      ...common.module,
      rules: [
        {
          test: /\.(ts|tsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                '@babel/preset-env',
                '@babel/preset-react',
                '@babel/preset-typescript'
              ],
              plugins: [
                ['import', {
                  libraryName: 'antd',
                  libraryDirectory: 'es',
                  style: true
                }]
              ]
            }
          }
        },
        {
          test: /\.css$/,
          use: [
            MiniCssExtractPlugin.loader, //提取css到单独的文件
            {
              loader: 'css-loader',
              options: {
                modules: {
                  localIdentName: '[name]__[local]--[hash:base64:5]'
                }
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['postcss-preset-env']
                }
              }
            }
          ],
          include: /\.module\.css$/
        },
        {
          test: /\.css$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['postcss-preset-env']
                }
              }
            }
          ],
          exclude: /\.module\.css$/
        },
        {
          test: /\.less$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            {
              loader: 'less-loader',
              options: {
                lessOptions: {
                  javascriptEnabled: true,
                  modifyVars: {
                    '@primary-color': '#1890ff'
                  }
                }
              }
            }
          ]
        },
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                modules: {
                  localIdentName: '[name]__[local]--[hash:base64:5]'
                }
              }
            },
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['postcss-preset-env']
                }
              }
            },
            'sass-loader'
          ],
          include: /\.module\.scss$/
        },
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: ['postcss-preset-env']
                }
              }
            },
            'sass-loader'
          ],
          exclude: /\.module\.scss$/
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg)$/,
          type: 'asset',
          parser: {
            dataUrlCondition: {
              maxSize: 8192
            }
          },
          generator: {
            filename: 'assets/images/[name].[hash][ext]'
          }
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/,
          type: 'asset/resource',
          generator: {
            filename: 'assets/fonts/[name].[hash][ext]'
          }
        }
      ]
    },
    resolve: {
      ...common.resolve
    },
    plugins: [
      //提取css到单独的文件
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[name].[contenthash].chunk.css'
      })
    ],
    optimization: {
      minimize: true,
      //压缩
      minimizer: [
        new TerserWebpackPlugin({
          terserOptions: {
            compress: {
              drop_console: true,
              drop_debugger: true
            }
          }
        }),
        new CssMinimizerPlugin()
      ],
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            name: 'vendors',
            test: /[\\/]node_modules[\\/]/,
            priority: 10,
            chunks: 'initial'
          },
          common: {
            name: 'common',
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true
          },
          antd: {
            name: 'antd',
            test: /[\\/]node_modules[\\/]antd[\\/]/,
            priority: 15,
            chunks: 'all'
          }
        }
      },
      runtimeChunk: {
        name: 'runtime'
      }
    },
    performance: {
      hints: 'warning',
      maxEntrypointSize: 512000,
      maxAssetSize: 512000
    }
  };
   //是否分析文件
  if (env && env.analyze) {
    config.plugins.push(new BundleAnalyzerPlugin());
  }

  return config;
};

``` 

## 10. 执行pnpm run build:analyze  
  - env { WEBPACK_BUNDLE: true, WEBPACK_BUILD: true, analyze: true }
