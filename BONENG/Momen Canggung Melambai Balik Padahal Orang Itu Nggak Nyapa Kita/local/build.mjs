import {createRequire} from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const esbuild = require('esbuild');
await esbuild.build({
  entryPoints: ['local/entry.tsx'], bundle: true, outfile: 'local/dist/bundle.js', format: 'iife', jsx: 'automatic', loader: {'.json': 'json'},
  alias: {remotion: './local/shim-remotion.tsx', '@remotion/captions': './local/shim-captions.ts'},
  nodePaths: ['/opt/npm-tools/node_modules'], logLevel: 'info',
});
