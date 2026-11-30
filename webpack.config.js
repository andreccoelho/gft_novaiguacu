const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: path.resolve(__dirname, "./src/index.js"),
    devtool: isProd ? false : "inline-source-map",
    output: {
      filename: "bundle.js",
      path: path.resolve(__dirname, "./build"),
      clean: true,
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: "babel-loader",
        },
      ],
    },
    resolve: {
      extensions: [".js", ".jsx"],
    },
    plugins: [
      new CopyWebpackPlugin({
        patterns: [{ from: "public", to: "./" }],
      }),
    ],
    performance: {
      hints: false,
    },
    devServer: {
      open: true,
      historyApiFallback: true,
      static: {
        directory: path.resolve(__dirname, "./public"),
      },
    },
  };
};
