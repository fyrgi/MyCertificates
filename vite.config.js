import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/MyCertificates/' : '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    ...(command === 'build'
      ? [{
          name: 'github-pages-spa-fallback',
          closeBundle() {
            copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
          },
        }]
      : []),
  ],
}))
