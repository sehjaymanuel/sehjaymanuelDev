const path = require('path');

 module.exports = {
    mode: 'development', 
    devtool: "eval-cheap-module-source-map",
    entry:'./src/index.js',
    output: {
        filename:'main.js',
        path: path.resolve(__dirname, 'dist'),
    },
   
 };
 

 /*const path = require('path');

module.exports = {
  mode: 'development',

  entry: './src/index.js',

  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },

  devtool: 'eval-cheap-module-source-map',

  cache: {
    type: 'filesystem',
  },

  devServer: {
    port: 8081,
    hot: true,
    static: {
      directory: path.resolve(__dirname, 'public'),
    },
    historyApiFallback: true,
    open: true,
  },
};
*/