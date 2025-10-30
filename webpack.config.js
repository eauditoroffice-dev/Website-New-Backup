const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
/* const OptimizeCssAssetsPlugin = require('optimize-css-assets-webpack-plugin'); */

module.exports = {
	entry: './src/index.js',
	output: {
		path: path.resolve(__dirname, './dist'),
		filename: 'bundle.[contenthash].js',
		publicPath: './dist/',
	},
	module: {
		rules: [
			{
				test: /\.(js|jsx)$/,
				exclude: /node_modules/,
				loader: 'babel-loader',
			},
			{
				test: /\.css$/,
				use: [MiniCssExtractPlugin.loader, 'css-loader'],
			},
			{
				test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
				use: ['file-loader'],
				type: 'asset/resource',
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({ template: './public/index.html' }),
		new MiniCssExtractPlugin({ filename: 'style.[contenthash].css' }),
		new CleanWebpackPlugin({}),
		new TerserPlugin({}),
	],
	// optimization: {
	// 	minimizer: [
	// 		new OptimizeCssAssetsPlugin({
	// 			cssProcessorOptions: {
	// 				map: {
	// 					inline: false,
	// 					annotation: true,
	// 				},
	// 			},
	// 		}),
	// 	],
	// 	splitChunks: {
	// 		chunks: 'all',
	// 	},
	// },

	// resolve: {
	// 	extensions: ['.js', '.jsx'],
	// },
};
