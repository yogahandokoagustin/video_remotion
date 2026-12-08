import {build} from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import path from 'path';
const root = path.resolve(process.cwd());
await build({
  entryPoints: [path.join(root, 'scripts/preview-entry.tsx')],
  bundle: true, outfile: path.join(root, 'preview/bundle.js'), format: 'iife', platform: 'browser',
  jsx: 'automatic', loader: {'.json': 'json', '.ttf': 'file'},
  nodePaths: ['/opt/npm-tools/node_modules'],
  alias: {remotion: path.join(root, 'scripts/remotion-shim.tsx'), '@remotion/captions': path.join(root, 'scripts/captions-shim.ts')},
  define: {'process.env.NODE_ENV': '"production"'}, logLevel: 'warning',
});
console.log('bundle ok');
