# @dxtmisha/configuration

[![npm version](https://badge.fury.io/js/@dxtmisha%2Fconfiguration.svg)](https://www.npmjs.com/package/@dxtmisha/configuration)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)

`@dxtmisha/configuration` provides shared, ready-to-use Vite and TypeScript configuration presets for building UI components, libraries, and applications within the DXT UI ecosystem.

## Why this library?

Configuring Vite build pipelines and TypeScript options across multiple packages in a monorepo often leads to duplicated config files, inconsistent build settings, and maintenance overhead.

`configuration` centralizes standardized build presets (Vite configs, TypeScript bases, rollup plugins, MDX support) into reusable exports, ensuring consistent build outputs and zero boilerplate across packages.

## Dev server boot loader

`vitePluginBootLoader` (`@dxtmisha/configuration/vitePluginBootLoader`) replaces the white window of a starting dev server: a startup page until the first response, a counter while the browser loads files, and a small counter at the top for files loaded later. It does not affect production builds or tests. The `ui…VitePlugin` of every design system includes it; pass `bootLoader: false` to turn it off.

The middle of the screen shows `dxt.ui`, and in the `ui…VitePlugin` of a design system its package name. Set your own text and image (a URL or a path to a file) with options:

```ts
uiD1VitePlugin({ bootLoader: { text: 'My project', image: 'src/assets/logo.svg' } })
```

## Presets & Configurations

### Vite Presets

- **`viteBasic`** (`@dxtmisha/configuration/viteBasic`)
  Default ready-to-use Vite configuration preset for standard libraries, built on top of `viteBasicFunction` with default options.

- **`viteBasicBase`** (`@dxtmisha/configuration/viteBasicBase`)
  Flexible base Vite configuration factory for libraries (functions, composables, classes, TypeScript) without framework-specific plugins. Supports custom `plugins`, lightningcss, `vite-plugin-dts`, Rollup options, and CSS asset plugins.

- **`viteBasicFunction`** (`@dxtmisha/configuration/viteBasicFunction`)
  Vite configuration factory for Vue functional libraries, built on top of `viteBasicBase` with `@vitejs/plugin-vue` automatically included. Accepts an options object (`entry`, `name`, `target`, `outDir`, `minify`, `external`, `isPluginLibrary`, `isPluginStyle`, `fileCssName`, `fileLibraryName`, `rollupTypes`, `include`, `exclude`, etc.).

- **`viteBasicReact`** (`@dxtmisha/configuration/viteBasicReact`)
  Vite configuration factory for React functional libraries and component packages, built on top of `viteBasicBase` with `@vitejs/plugin-react` automatically included. Accepts standard `ViteBasicReactOptions` (`entry`, `name`, `target`, `outDir`, `minify`, `external`, `rollupTypes`, `include`, `exclude`, etc.).

- **`viteComponents`** (`@dxtmisha/configuration/viteComponents`)
  Optimized Vite configuration for Vue 3 UI component libraries (e.g. `d1`, `ui`). Preserves module structure (`preserveModules: true`), enables MDX documentation support, and integrates `vitePluginComponents` to automatically import component styles (`styleToken.css`).

- **`viteConstructors`** (`@dxtmisha/configuration/viteConstructors`)
  Vite configuration for constructor-based packages (`constructor`), aggregating all constructor entries from `src/library/` alongside `src/library.ts` with MDX support.

- **`viteFigma`** (`@dxtmisha/configuration/viteFigma`)
  Builds the Figma UI into `index.html` with `vite-plugin-singlefile` and the sandbox entry `src/code.ts` into `code.js`. Each output embeds its own dependency license report.

- **`viteFlags`** (`@dxtmisha/configuration/viteFlags`)
  Optimized build configuration preset for SVG flag and geographic asset packages (`src/flags.ts`).

- **`viteLibrariesRollup`** (`@dxtmisha/configuration/viteLibrariesRollup`)
  Multi-entry aggregate library build configuration (used by the root `dxt-ui` package), scanning entries from `src/library/` and bundling unified TypeScript declaration files (`rollupTypes: true`).

- **`viteMdx`** (`@dxtmisha/configuration/viteMdx`)
  Vite configuration with `@mdx-js/rollup` integration for compiling MDX documentation and interactive component examples.

- **`vitePurgeCss`** (`@dxtmisha/configuration/vitePurgeCss`)
  Vite configuration preset combining `viteBasicFunction` with `vitePluginPurgeCss` to eliminate unused CSS from production bundles.

### Rollup & Vite Plugins

- **`vitePluginComponents`** (`@dxtmisha/configuration/vitePluginComponents`)
  Post-build Vite plugin for UI component libraries that automatically injects `./styleToken.css` imports into component entry points (`components/Ui/*/index.js`).

- **`vitePluginLibrary`** (`@dxtmisha/configuration/vitePluginLibrary`)
  Post-build Vite plugin for library packages that automatically injects `./style.css` (or custom CSS file) imports into the library bundle (`library.js`).

- **`vitePluginLicenses`** (`@dxtmisha/configuration/vitePluginLicenses`)
  All presets based on `viteBasicBase` include this plugin. For a standalone Vite app, add it to the build configuration.

  ```ts
  import { defineConfig } from 'vite'
  import { vitePluginLicenses } from '@dxtmisha/configuration/vitePluginLicenses'

  export default defineConfig({ plugins: [vitePluginLicenses()] })
  ```

  The default mode uses [Vite's license report](https://vite.dev/config/build-options#build-license) to emit `THIRD_PARTY_LICENSES.md` and respects explicit `build.license` settings. Distribute the report with the build. The `viteFigma` preset selects `'html'` and `'code'` automatically.

  The Nitro server environment embeds its report in the server entry script because Nitro drops standalone assets. Review entries missing license text and check prebuilt bundles, copied assets, additional notices and source distribution terms separately. External imports and local workspace sources may be absent from the report.

- **`vitePluginPurgeCss`** (`@dxtmisha/configuration/vitePluginPurgeCss`)
  Post-build Vite plugin for eliminating unused CSS from production bundles using PurgeCSS.

- **`vitePluginStyle`** (`@dxtmisha/configuration/vitePluginStyle`)
  Post-build Vite plugin (`vite-ui-plugin-style`) that automatically discovers associated CSS style assets (`chunk.viteMetadata.importedCss`) and injects relative `import` statements into corresponding `.js` chunks and files.

### TypeScript Presets

- **`tsconfig/tsconfig.app.json`**
  Base TypeScript configuration preset for browser application and library client code (ESNext, DOM, strict type-checking, JSX preservation).

- **`tsconfig/tsconfig.react.json`**
  Base TypeScript configuration preset for React applications and libraries (`jsx: react-jsx`, `jsxImportSource: react`, strict type-checking, DOM lib, and Vite client types).

- **`tsconfig/tsconfig.node.json`**
  Base TypeScript configuration preset for Node.js build scripts, Vite configs, and CLI tools.

## Installation

```bash
npm install @dxtmisha/configuration
```

## Quick Start

### Basic Library

```javascript
// vite.config.js
import { viteBasic } from '@dxtmisha/configuration/viteBasic'

export default viteBasic
```

### Customized Functional Library
 
```javascript
// vite.config.js
import { viteBasicFunction } from '@dxtmisha/configuration/viteBasicFunction'

export default viteBasicFunction({
  entry: 'src/library.ts',
  isPluginStyle: true,
  rollupTypes: true
})
```

### React Functional Library

```javascript
// vite.config.js
import { viteBasicReact } from '@dxtmisha/configuration/viteBasicReact'

export default viteBasicReact({
  entry: 'src/library.ts',
  rollupTypes: true
})
```

### UI Component Library

```javascript
// vite.config.js
import { viteComponents } from '@dxtmisha/configuration/viteComponents'

export default viteComponents
```

### Extending TypeScript Presets

```json
// tsconfig.json
{
  "extends": "@dxtmisha/configuration/tsconfig/tsconfig.app.json"
}
```

## Principles

- **Zero boilerplate** — pre-configured plugins, aliases, and rollup options for instant setup.
- **Modular presets** — select specialized configs for component libraries, flags, or MDX docs.
- **DXT UI ecosystem default** — guarantees full compatibility across all monorepo packages.
- **TypeScript & ESM first** — strict typing and modern ESM module outputs.

## Documentation

Full API reference, examples, and guides:

**[📖 https://dxtmisha.github.io/dxt-ui/](https://dxtmisha.github.io/dxt-ui/)**

## License

[MIT](LICENSE)
