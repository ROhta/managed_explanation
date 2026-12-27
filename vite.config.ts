import {defineConfig} from 'vite-plus'

export default defineConfig({
  // Slidev の slide-import-guard が <img src="/img/..."> を許可範囲外と判定するのを避ける（dev のみ）
  server: {fs: {strict: false}},
  lint: {
    ignorePatterns: ['dist/**', 'node_modules/**'],
    options: {typeAware: true, typeCheck: true},
  },
  fmt: {
    semi: false,
    singleQuote: true,
    bracketSpacing: false,
    sortPackageJson: false,
    // スライド本文は整形で崩れるため対象外
    ignorePatterns: [
      'dist/',
      'node_modules/',
      'slides.md',
      'slides/',
      'public/',
      '.github/',
      'pnpm-lock.yaml',
    ],
  },
})
