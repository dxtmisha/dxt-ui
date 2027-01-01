import { viteFigma } from '@dxtmisha/configuration/viteFigma'
import { uiD1VitePlugin } from '@dxtmisha/d1/plugin'
import { viteAssetNotices } from '../d1/viteAssetNotices.ts'

// https://vite.dev/config/
export default viteFigma(
  process.argv.includes('--watch'),
  import.meta.dirname,
  [uiD1VitePlugin(), viteAssetNotices]
)
