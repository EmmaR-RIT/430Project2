import { globSync } from 'glob'; // eslint-disable-line n/no-unpublished-import
import path from 'node:path';


// Generates an object of all the entry files to be packed
const files = {};
const directory = path.resolve(import.meta.dirname, 'src/client/react/pages').substring(import.meta.dirname.length);
globSync(`.${directory}/**.jsx`).forEach((elem) => { files[elem.substring(directory.length, elem.length - 4)] = `./${elem}`; });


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
