import { viteBasicFunction } from '@dxtmisha/configuration/viteBasicFunction'

// https://vite.dev/config/
export default viteBasicFunction({
  entry: [
    'src/library.ts',
    'src/handler.ts',
    'src/plugin.ts'
  ]
})
