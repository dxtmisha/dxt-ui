import { viteBasicFunction } from '@dxtmisha/configuration/viteBasicFunction'

// https://vite.dev/config/
export default viteBasicFunction({
  // API Extractor cannot follow the global `google` namespace, declarations are emitted per file
  bundleTypes: false
})
