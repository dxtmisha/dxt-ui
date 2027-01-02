---
name: constructor-vite-vue-ssr-design-system-setup
description: Setting up design-system libraries on @dxtmisha/constructor in Vite, Vue, and SSR/Nitro apps — `@dxtmisha/constructor/plugin`, `dxtFunctionalPlugin`, `Icons`, `dxt-flags`, `design.config.json`, `dxt-package`. Use when configuring vite.config, client/server entry points, SSR, icon and flag assets, or bootstrapping a new design-system package.
---

# Vite Plugin, App Setup, Media & Project Configuration Guide

This guide covers how to configure Vite plugins, Vue application setup, media/icons/flag assets, `design.config.json`, build presets, and SSR initialization when creating or consuming UI libraries built on `@dxtmisha/constructor`.

For related topics, see:
- `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md` — `@dxtmisha/constructor` internals and `npm run constructor`
- `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md` — wiring constructors inside UI design-system packages
- `@dxtmisha/functional:vue-component-implementation-standards.md` — Vue SFC wrappers and `*Design` conventions
- `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` — SCSS variables, palettes, and `ui.v(...)` / `ui.n(...)` conventions
- `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md` — design token schemas and `dxt-ui` property generation

---

## 1. Vite Plugin Integration (`@dxtmisha/constructor/plugin`)

Design-system packages built with `dxt-ui` expose a generated Vite plugin at `<package>/plugin` (generated in `src/library/plugin.ts`). That wrapper calls `Plugin` from `@dxtmisha/constructor/plugin` using metadata generated in `src/library/design.ts` (`designName`, `packageName`, `componentsReg`, `styleVarsReg`, `componentsList`).

### What `Plugin` Does

`Plugin.init()` returns a Vite plugin with `enforce: 'pre'` (`transform`) and `order: 'post'` (`generateBundle`):

1. **Main CSS Import Injection (`styleMain: true`)**:
   - On the first transformed user JS/TS file in `src/` (outside `node_modules`), prepends `import '<package>/style.css';`.
2. **Vue Component Auto-Import (`component: true`)**:
   - Scans `.vue` files in `src/` for matching component tags (`componentsReg` / `componentsList`).
   - Skips any component already imported from `<package>/<Component>` and injects missing `import { <Component> } from'<package>/<Component>';` statements right after `<script setup>` (or adds `<script setup>` if absent).
3. **Style & Token Transformation (`style: true`)**:
   - Processes non-empty user `.css`, `.sass`, and `.scss` files in `src/` (including Vue SFC `<style>` blocks).
   - **File opt-out**: add `// <design>-css-ignore` anywhere in the file to skip all style transformations for that file.
   - **Line opt-out**: add `// <design>-mode-none` at the end of a line to skip fallback removal and mixin conversion on that line.
   - **In `.scss` / `.sass` files**:
     - Prepends `@use '<package>/ui-properties' as <namespace>;` (`styleNamespace`, default `'ui'`; pass `'*'` to emit global `@include ...` without a namespace prefix).
     - Strips fallback hex/rgb/rgba literals inside `var(--..., #hex|rgb|rgba)`.
     - Rewrites CSS custom property prefixes matching `styleVarsReg` to include `<design>-`.
     - Converts custom shorthand declarations registered in `STYLE_MODIFICATION` (such as `flex-position`, `padding-x`, `margin-y`, `palette`, `background-color`, `color-opacity`, `clamp`, `width`, `squared`, `circle`, `translate-x`, `rotate`) into `@include <namespace>.<camelCase>(...)`.
   - **In `.css` / `<style lang="css">` blocks**: applies fallback removal and `styleVarsReg` variable prefix rewriting without injecting SCSS `@use` or `@include`.
4. **Unused CSS Custom Property Cleanup (`styleClean: true` when `map` is `false`)**:
   - In `generateBundle`, `PluginClean` removes unused `--*` CSS custom property declarations across emitted CSS assets while keeping any property referenced in CSS (`var()`, `@container style()`, `@property`, `transition-property`), JS chunks, or HTML assets.
   - Skipped automatically whenever source maps (`map`) are enabled because declaration removal shifts line offsets.
5. **Source Maps (`map`)**:
   - Automatically enabled when Vite `build.sourcemap` is true or `mode === 'development'`. Uses `PluginMap` (`MagicString`) to emit v3 boundary source maps.

### `PluginOptions` Reference

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `style` | `boolean` | `true` | Enable CSS/SCSS token and mixin transformations |
| `styleNamespace` | `string` | `'ui'` | Namespace used for `@use '<package>/ui-properties' as ...` (use `'*'` for dotless mixins) |
| `styleMain` | `boolean` | `true` | Auto-import `<package>/style.css` in the first `src/` JS/TS module |
| `styleClean` | `boolean` | `true` (when `!map`) | Strip unused CSS custom properties in `generateBundle` |
| `styleCleanKeep` | `readonly (string \| RegExp)[]` | `[]` | Custom property prefixes or patterns never removed by `PluginClean` |
| `styleCleanRemove` | `readonly (string \| RegExp)[]` | `[]` | Restrict `PluginClean` removal only to matching prefixes or patterns (empty removes all unused) |
| `component` | `boolean` | `true` | Auto-import UI components inside `.vue` templates |
| `bootLoader` | `boolean \| { text?: string, image?: string }` | `true` | Dev server only: startup page and loading counters instead of a white window (`vitePluginBootLoader` from `@dxtmisha/configuration`). The middle shows the package name of the design system (`text` overrides it) and under it `description`; above it the `image` of the options below or of `bootLoader`: a URL or a path to a file |
| `description` | `string` | from `design.config.json` | Dev server only: text under the name on the loading screen |
| `image` | `string` | from `design.config.json` | Dev server only: image on the loading screen, usually an external address |
| `map` | `boolean` | `sourcemap \|\| isDev` | Generate source maps for plugin transforms |
| `viteOptions` | `VitePlugin` | `undefined` | Extra Vite plugin hook overrides merged into the returned plugin object |

### Consumer `vite.config.ts` Example

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiAcmeVitePlugin } from '@scope/acme-ui/plugin'

export default defineConfig({
  plugins: [
    vue(),
    uiAcmeVitePlugin({
      styleNamespace: 'ui',
      styleCleanKeep: ['--app-']
    })
  ]
})
```

For manual setup without auto-imports, pass `{ component: false, styleMain: false }` and import `<package>/style.css` (or `<package>/style/ui.scss`) and components explicitly.

---

## 2. Vue Application Setup (`dxtFunctionalPlugin`)

`@dxtmisha/functional` exports `dxtFunctionalPlugin` (`Plugin<[options?: FunctionalPluginOptions]>`) to configure shared runtime services when booting a Vue app:

```typescript
import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import { acmeMakeIcons } from '@scope/acme-ui/media'
import App from './App.vue'
import router from './router'

acmeMakeIcons()

const app = createApp(App)

app.use(router)
app.use(dxtFunctionalPlugin, {
  api: { urlRoot: '/api' },
  location: 'en-US',
  metaSuffix: ' | My App',
  icons: { url: '/icons/' },
  router
})

app.mount('#app')
```

### `FunctionalPluginOptions` Mapping

| Option | Target Service | Purpose |
| :--- | :--- | :--- |
| `api` | `Api.setConfig` | Base URL, headers, and request configuration for API composables |
| `translate` | `Translate.setConfig` | Translation catalog/endpoint configuration |
| `location` | `GeoRef.setValueDefault` | Default locale / language string or resolver callback |
| `metaSuffix` | `useMeta().setSuffix` | Global suffix appended to page titles |
| `icons` | `Icons.setConfig` | Base `/icons/` URL and custom icon loaders map |
| `iconsSocial` | `MediaSocial.addIcons` | Additional social icon definitions for `@dxtmisha/media` |
| `router` | `RouterItemRef.set` | Vue Router instance (auto-detected from `app.config.globalProperties.$router` if omitted) |
| `errorCauses`, `errorHandlers`, `errorCallbacks` | `ErrorCenter` | Global error causes, handlers, and listener callbacks |
| `components` | `ComponentStorage.addList` | Named component registry for dynamic component resolution |

In addition, `dxtFunctionalPlugin.install()` calls `executeUseGlobalInit()` to initialize `ExecuteUseType.global` managed singletons.

### Global Component TypeScript Support

UI libraries generated by `dxt-ui` emit `src/library/types.ts` (built to `./dist/library/types.d.ts` and exported via `"."` / `"./types.d.ts"`) augmenting `@vue/runtime-core`'s `GlobalComponents` interface, plus `"web-types": "./dist/web-types.json"` in `package.json` for IDE autocompletion when using auto-imported template tags.

---

## 3. Media, Icons & Flag Sprites

### Generated UI Library Icons (`<package>/media` & `Icons`)

When icon assets exist under `src/media/icons/` in a design library package, `dxt-ui` (`LibraryMedia`) generates `src/library/media.ts` (exported as `./media`):

- Exports `<design>MakeIcons = (): void => { ... }`.
- Registers each file with lazy dynamic `import(...)` callbacks (`Icons.add('<icon-name>', async () => (await import('...'))?.default)`), flattening nested subdirectories with `-`.

At runtime, `Icons` (`@dxtmisha/functional` / `@dxtmisha/functional-basic`) resolves icons used by `Icon` and `Image`:

- **`Icons.setConfig({ url?, list? })`**: configures the fallback `url` (defaults to `'/icons/'`, resolving `@name` to `<url><name>.svg`) and registers static URLs, Promises, or lazy import factories (`() => Promise<...>`).
- **Direct registry API**: `Icons.add(name, item)`, `Icons.addByList(record)`, `Icons.addGlobal(name, file)`, `Icons.addLoad(name)`, `Icons.is(name)`, `Icons.get(name, url?)` (async client resolution), and `Icons.getAsync(name, url?)` (synchronous resolution used during SSR).
- **`MediaSocial`** (`@dxtmisha/media`): manages social network icon/URL/nickname definitions configured via `dxtFunctionalPlugin({ iconsSocial })` or `MediaSocial.addIcons(...)`.

### Country Flag Sprites (`dxt-flags` & `GeoFlagRef`)

`dxt-flags` (`DesignFlags` in `@dxtmisha/scripts`) compiles a directory of SVG flag icons into a `.webp` sprite sheet plus background-position utility classes:

- Reads `.svg` files from `src/assets/flags` (defaults: `width = 96`, `height = 72`, `columns = 12`).
- Writes `src/assets/flags.webp` and `src/styles/flags.css` containing `.ui-sys-flags` and `.ui-sys-flags--<flagName>` classes.
- Flag libraries can build with `@dxtmisha/configuration/viteFlags` (`entry: ['src/library.ts', 'src/flags.ts']`).
- Pair with `GeoFlagRef` (`@dxtmisha/functional`) for reactive locale/country flag code lookups bound to `GeoRef`.

---

## 4. Project Configuration (`design.config.json`)

Every package managed by `@dxtmisha/scripts` can declare a `design.config.json` at its root, optionally inheriting shared settings via `"extends"`:

```json
{
  "extends": "../../design.config.json",
  "project": "AcmeUi",
  "name": "acme"
}
```

### Supported Configuration Keys (`DesignUiConfig` / `PropertiesConfig`)

| Category | Keys | Notes / Defaults |
| :--- | :--- | :--- |
| **Inheritance** | `extends` | Relative path to parent `design.config.json` |
| **Design Identity** | `project`, `name`, `alternativeName`, `packagePrefix`, `distDir` | `name` defaults to `'ui'`, `project` to `'ui'`, `distDir` to `'dist'` |
| **Type Scanning (`dxt-types`)** | `typesDir`, `typesPaths`, `typesMatch`, `typesExclude`, `typesWithoutVue` | Set `typesWithoutVue: true` to skip `.vue` parsing |
| **Token Separators** | `separator`, `separatorBasicName`, `separatorLimit` | Defaults: `'/'`, `'basic'`, `6` |
| **Wiki & AI Tooling** | `wikiLanguage`, `aiResourcesDir`, `promptScanDepth`, `promptInclude`, `promptExclude`, `promptPackageOnly`, `aiType`, `aiModel`, `aiKey`, `aiConfig`, `aiTypesConcurrency` | Defaults: `aiResourcesDir: 'ai-resources'`, `promptScanDepth: 6`, `aiType: 'gemini'`, `aiTypesConcurrency: 8` |

---

## 5. Scaffolding, Design Library Build & Vite Presets

### Package Scaffolding (`dxt-package`)

`PackageInit` scaffolds standardized packages via CLI:

```bash
dxt-package --type <library|project|nitro|figma> [--dir <targetDir>]
```

### Design Library Generation (`dxt-ui`)

Running `dxt-ui [--name <component>]` (`DesignUi`) compiles design tokens, component wrappers, and library entrypoints in a UI package:

1. Runs `Styles` (`src/styles/<Project>/{vars,classes,properties,basic,style}.scss`, token list, and initial `main.scss` if absent), `DesignWiki`, and `DesignComponent` (all components or the requested `--name`).
2. Writes root `ui-properties.scss` (`@forward "./src/styles/<Project>/style.scss";`).
3. Generates `src/library/media.ts`, `src/library/style.ts`, `src/library/design.ts`, `src/library/plugin.ts`, `src/library/ai-list.wiki.ts` (plus `src/components/AiWiki.vue`), and `src/library/types.ts`.
4. Updates `package.json` `exports` (`'.'`, `'./plugin'`, `'./media'`, `'./style.css'`, `'./style/ui.scss'`, `'./ui-properties'`, `'./types.d.ts'`), `'web-types'`, and `sideEffects`.

> **Important**: Never hand-edit generated files inside `src/library/` or `src/styles/<Project>/`, and do not run `npm run ui` or `npm run library` automatically unless explicitly asked by the user.

### Vite Presets (`@dxtmisha/configuration`)

| Export | Target Use Case |
| :--- | :--- |
| `@dxtmisha/configuration/viteBasicBase` | Base library preset (`vite-plugin-dts`, `lightningcss` via `browserslist`, `vitePluginLibrary`, `vitePluginStyle`) |
| `@dxtmisha/configuration/viteBasicFunction` | Extends `viteBasicBase` with `@vitejs/plugin-vue` for composable/class libraries |
| `@dxtmisha/configuration/viteComponents` | Design-system component libraries (`getLibraryEntries()`, `preserveModules`, `cssCodeSplit`, `@vue-macros/define-render/vite`, `@mdx-js/rollup`, `vitePluginComponents()`) |
| `@dxtmisha/configuration/viteConstructors` | Constructor packages |
| `@dxtmisha/configuration/viteFlags` | Libraries bundling `src/library.ts` + `src/flags.ts` |
| `@dxtmisha/configuration/vitePurgeCss` | Extends `viteBasicFunction` with `vitePluginPurgeCss` |
| `@dxtmisha/configuration/viteBasic`, `viteBasicReact`, `viteFigma`, `viteMdx`, `viteLibrariesRollup` | Standard app, React, Figma plugin, MDX, and multi-entry Rollup builds |

---

## 6. SSR & Nitro Integration

To avoid cross-request state leaks and hydration mismatches in SSR applications:

1. **Per-Request App Instance**: Always instantiate a fresh Vue app per request with `createSSRApp` (or `uiCreateApp` from `@dxtmisha/nitro-basic/client`) — never reuse a global `app` or `router` singleton across server requests.
2. **Per-Request Storage (`ServerStorage`)**: Initialize `ServerStorage.init(...)` on the server so component/constructor caches and translation/storage state stay isolated per request and serialize cleanly for client hydration.
3. **Nitro SSR Setup (`nitro/vite` + `@dxtmisha/nitro-basic`)**:
   - **Vite config**: combine `vue()` and `nitro({ serverDir: './server' })` with `build: { cssCodeSplit: true }`.
   - **`src/entry-server.ts`**: invoke `uiBootstrapServer()` (sets up `uiCookieStorage()`, `uiServerStorage()`, `uiIdServer()`) and render each `Request` via `uiCreateServerApp(...)`.
   - **`src/entry-client.ts`**: invoke `uiBootstrapClient()` (`uiIdClient()`) before `uiCreateClientApp(...)`.
   - **`server/plugins/ui-plugin.ts`**: register `initPluginBasic(nitroApp)` from `@dxtmisha/nitro-basic/plugin`.
