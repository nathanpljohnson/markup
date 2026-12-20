import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Course content is most of the bundle; one chunk per content file keeps each under the size warning.
const chunkOf = (id: string) => {
  if (id.includes('node_modules')) return 'vendor'
  const m = /src[\\/]content[\\/]([\w-]+)\.ts$/.exec(id)
  return m && m[1] !== 'index' ? `content-${m[1]}` : null
}

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: { codeSplitting: { groups: [{ name: chunkOf, debugName: 'by-file' }] } },
    },
  },
})
