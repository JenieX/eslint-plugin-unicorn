import { defineConfig } from 'tsdown';

const config = defineConfig({
  entry: ['index.js'],
  format: 'commonjs',
  dts: false,

  outExtensions({ format }) {
    if (format === 'cjs') {
      return {
        js: '.js',
        dts: '.d.ts',
      };
    }
  },

  exports: true,

  // unbundle: true,
  // deps: {
  // onlyBundle: false,
  // neverBundle: true,
  // },
});

export default config;
