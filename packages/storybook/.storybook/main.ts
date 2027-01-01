import type { StorybookConfig } from '@storybook/vue3-vite'

import { mergeConfig, type Plugin } from 'vite'
import { vitePluginLicenses } from '@dxtmisha/configuration/vitePluginLicenses'
import DefineRender from '@vue-macros/define-render/vite'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

import { fileURLToPath } from 'url'

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): string {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)))
}

/** Supplement Vite's preview report with prebuilt manager and accessibility notices. */
const storybookNotices: Plugin = {
  name: 'storybook-notices',
  apply: 'build',
  /** Resolve axe-core from the accessibility addon so source links follow its actual version. */
  generateBundle(): void {
    const resolveAddon = createRequire(import.meta.resolve('@storybook/addon-a11y/package.json'))
    const directory = dirname(resolveAddon.resolve('axe-core/package.json'))
    const { version }: { version: string } = resolveAddon('axe-core/package.json')
    const source = readFileSync(join(directory, 'axe.js'), 'utf8')
    const header = source.match(/^\/\*![\s\S]*?\*\//)?.[0]
    if (!header) {
      return this.error('Missing axe-core copyright notice')
    }

    this.emitFile({
      type: 'asset',
      fileName: 'licenses/STORYBOOK-NOTICES.txt',
      source: [
        readFileSync(new URL('./REACT.txt', import.meta.url), 'utf8'),
        header,
        `The source for axe-core ${version} is available under MPL 2.0 at`,
        `https://github.com/dequelabs/axe-core/tree/v${version}`,
        `https://registry.npmjs.org/axe-core/-/axe-core-${version}.tgz (package/axe.js)`,
        readFileSync(join(directory, 'LICENSE-3RD-PARTY.txt'), 'utf8')
      ].join('\n\n')
    })
  }
}

const config: StorybookConfig = {
  staticDirs: [{ from: '../../d1/licenses', to: '/licenses' }],
  stories: [
    '../../video/src/**/*.mdx',
    '../../video/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../maps/src/**/*.mdx',
    '../../maps/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../ai/src/**/*.mdx',
    '../../ai/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../config/src/**/*.mdx',
    '../../config/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../cms-nitro/src/**/*.mdx',
    '../../cms-nitro/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../cms-api/src/**/*.mdx',
    '../../cms-api/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../cms/src/**/*.mdx',
    '../../cms/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    // Constructor & Styles
    '../../constructor/src/storybook/**/*.mdx',
    '../../constructor/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../styles/src/storybook/**/*.mdx',
    '../../styles/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',

    // Figma Ecosystem
    '../../figma/src/storybook/**/*.mdx',
    '../../figma/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../figma-code/src/storybook/**/*.mdx',
    '../../figma-code/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../figma-ref/src/storybook/**/*.mdx',
    '../../figma-ref/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',

    // Functional & SSR
    '../../functional/src/**/*.mdx',
    '../../functional/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../functional-basic/src/storybook/**/*.mdx',
    '../../functional-basic/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../nitro-basic/src/storybook/**/*.mdx',
    '../../nitro-basic/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',

    // Media
    '../../media/src/storybook/**/*.mdx',
    '../../media/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',

    // MCP & Scripts
    '../../demo-mcp/src/**/*.mdx',
    '../../demo-mcp/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../mcp/src/**/*.mdx',
    '../../mcp/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../scripts/src/storybook/**/*.mdx',
    '../../scripts/src/storybook/**/*.stories.@(js|jsx|mjs|ts|tsx)',

    // Demo & Wiki
    '../../d1/src/**/*.mdx',
    '../../d1/src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../../wiki/src/media/functional/**/*.mdx',
    '../../wiki/src/media/functional/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  storySorts: [
    {
      method: 'alphabetical'
    }
  ],
  addons: [
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs')
  ],
  features: {
    docgenServer: false
  },
  framework: {
    name: getAbsolutePath('@storybook/vue3-vite'),
    options: {
      docgen: false
    }
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      base: '/dxt-ui/',
      plugins: [DefineRender(), vitePluginLicenses(), storybookNotices],
      build: {
        // Keep the required axe-core copyright header in the minified chunk.
        rolldownOptions: { output: { comments: { legal: true } } },
        sourcemap: false
      }
    })
  }
}
export default config
