const path = require("path");

module.exports = {
  entry: "./js/main.ts", // points to your main.ts
  output: {
    filename: "bundle.js", // compiled file
    path: path.resolve(__dirname, "dist"),
},
resolve: {
  extensions: [".ts", ".js"],
},
module: {
  rules: [
{
      test: /\.ts$/,
      use: "ts-loader",
      exclude: /node_modules/,
     },
   ],
 }, mode: "development",
};