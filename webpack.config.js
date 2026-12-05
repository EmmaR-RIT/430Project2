import { globSync } from 'glob'; // eslint-disable-line n/no-unpublished-import
import path from 'node:path';

const files = {};
globSync('./src/client/react/pages/**.jsx').forEach((elem) => { files[elem.substring(23, elem.length - 4)] = `./${elem}`; });

export default {
	entry: files,
	module: {
		rules: [
			{
				test: /\.(js|jsx)$/u,
				exclude: /node_modules/u,
				use: { loader: 'babel-loader' },
			},
		],
	},
	mode: 'production',
	output: {
		path: path.resolve(import.meta.dirname, 'public/scripts'),
		filename: '[name].js',
	},
};
