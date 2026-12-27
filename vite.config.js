import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/').pop() || 'Wells-Mini-Farm'

// Keep the source template independent of the static Pages entry.
export default defineConfig({
  base: `/${repositoryName}/`,
  plugins: [{
    name: 'wells-source-template',
    transformIndexHtml: {
      order: 'pre',
      handler: () => readFileSync(new URL('./index.template.html', import.meta.url), 'utf8'),
    },
  }, react()],
})
