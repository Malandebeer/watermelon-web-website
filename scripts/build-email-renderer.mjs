import { build } from 'esbuild';

// Email rendering uses ordinary React, independent of the app's react-server
// condition. Bundle its renderer separately so the original templates work in RSC.
await build({
  entryPoints: ['lib/email/render-templates.ts'],
  outfile: 'lib/email/generated-renderer.js',
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  conditions: ['worker', 'browser'],
  define: { 'process.env.NODE_ENV': '"production"' },
  alias: { 'react-dom/server': 'react-dom/server.edge' },
  external: ['node:*'],
  minify: true,
  legalComments: 'none',
});
