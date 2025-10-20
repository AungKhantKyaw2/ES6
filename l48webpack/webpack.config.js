const path = require('path');

    module.exports = {
      entry: './src/index.js',
      mode: 'production',    // development or production  ,  add this line from ( https://webpack.js.org/  > Documentation > Configuration > Mode > Usage )
      module: {
        rules: [
          {
            test: /\.js?$/,
            use: 'babel-loader',
            exclude: /node_modules/,
          },
          {
            test: /\.css$/i,
          //  use: ["style-loader", "css-loader"],
            use:[
              { loader: 'style-loader' },
              {
                loader: 'css-loader',
                options: {
                  modules: true,
                }
              }
            ]
          },
      
        ],
      },

      output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'public'), // change to public
      },
      devServer: {
        static: {
          directory: path.join(__dirname, 'public'),
        },
        compress: true,
        port: 9000,
      },
      
    };