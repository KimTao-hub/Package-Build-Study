const path  = require("path")
const MiniCssExtractPlugin = require('mini-css-extract-plugin')
const TerserWebpackPlugin = require('terser-webpack-plugin')
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin')
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const HtmlWebpackPlugin = require("html-webpack-plugin")


module.exports =(env)=>{
  /*
    prod单独版
  */ 
  const config={
  //入口
  entry:{
    main:'./src/index.tsx'
  },
  output:{
    path:path.resolve(__dirname,'dist'),
    filename: '[name].[contenthash].js',
    chunkFilename: '[name].[contenthash].chunk.js',
    clean:true
  },
  mode:'production',
  //模块解析方式
  resolve:{
    extensions:['.tsx','.jsx','.js','.ts'],
    alias:{
        '@':path.resolve(__dirname,'src')
    }
  },
  //模块解析
  module:{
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
  plugins:[
    new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[name].[contenthash].chunk.css'
    }),
    new HtmlWebpackPlugin({
        template:'./public/index.html',
        favicon:'./public/favicon.ico'
    }),
  ],
  optimization: {
        minimize: true,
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
  performance:{
    hints:'warning',
    maxEntrypointSize:512000,
    maxAssetSize:512000
  }
  }
  if(env && env.analyze){
    config.plugins.push(new BundleAnalyzerPlugin())
  }
  return config
}