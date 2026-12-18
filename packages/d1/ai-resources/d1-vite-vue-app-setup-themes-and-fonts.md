---
name: d1-vite-vue-app-setup-themes-and-fonts
description: Configure Vite plugin (uiD1VitePlugin), Vue app initialization (d1MakeIcons, dxtFunctionalPlugin), global styles (@dxtmisha/d1/style.css, @dxtmisha/d1/ui-properties), root/scope classes (.d1-main, .d1-system, .d1-layout, .d1-grid, .d1-dark, .d1-palette--*), and Roboto / Material icon fonts in @dxtmisha/d1 applications. Use when setting up a D1 app, Vite config, dark mode, theme scopes, or page layout containers.
---

# App Setup, Global Styles, Scope Classes & Fonts (`@dxtmisha/d1`)

D1-specific Vite plugin, Vue app initialization, CSS/SCSS entry points, root/scope utility classes, and font/icon requirements.

> **Full Plugin & App Setup Guide (`@dxtmisha/constructor`)**:
> All `PluginOptions`, `dxtFunctionalPlugin` options, CSS/SCSS transform behavior, and SSR setup details live in `@dxtmisha/constructor/ai-resources/vite-vue-ssr-design-system-setup.md`. For `@dxtmisha/d1`, substitute:
> - Vite plugin: `uiD1VitePlugin` from `@dxtmisha/d1/plugin`
> - Media icons loader: `d1MakeIcons` from `@dxtmisha/d1/media`
> - Global CSS / SCSS properties: `@dxtmisha/d1/style.css` and `@dxtmisha/d1/ui-properties`

---

## 1. Vite & Vue App Setup (`vite.config.ts` & `main.ts`)

```ts
// vite.config.ts — auto-imports D1* components, injects @dxtmisha/d1/style.css, and transforms SCSS tokens
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { uiD1VitePlugin } from '@dxtmisha/d1/plugin'

export default defineConfig({
  plugins: [vue(), uiD1VitePlugin()]
})
```

```ts
// main.ts — register D1 icons and global functional services
import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import { d1MakeIcons } from '@dxtmisha/d1/media'
import App from './App.vue'

// Only needed manually if uiD1VitePlugin({ styleMain: false }) or plugin is not used:
// import '@dxtmisha/d1/style.css'

d1MakeIcons()

const app = createApp(App)
app.use(dxtFunctionalPlugin, {
  location: 'en-US',
  icons: { url: '/icons/' }
})
app.mount('#app')
```

```scss
// Component / feature SCSS — auto-injected by uiD1VitePlugin (when style: true), or import explicitly:
@use '@dxtmisha/d1/ui-properties' as ui;
```

---

## 2. Root & Scope Classes (`body` / Sections)

- **`.d1-main`** *(auto-applied to `body`)*: Sets `--d1-layout-*` tokens, base typography (`Roboto`, `16px/24px`), `onSurface` text color (`surface-high`), and `background: var(--d1-sys-background-0)`.
- **`.d1-system`**: Same as `.d1-main` without forcing `background` — use for isolated embedded widgets or transparent containers.
- **`.d1-layout`**: Provides responsive `--d1-layout-*` CSS variables only (`paddingX`, `paddingY`, `gapX`, `gapY`, `marginX`, `marginY`, `bleed`, `width`).
- **`.d1-grid`**: Provides responsive `--d1-grid-*` CSS variables (`--d1-grid-columns: 12`, `paddingX`, `paddingY`, `gapX`, `gapY`, `marginX`, `marginY`).
- **`.d1-dark`**: Switches surface backgrounds, palette tokens, shadows, and `.d1-palette--*` scopes inside it to dark theme values.
- **`.d1-palette--<color>`**: Overrides `--sys-palette` and `--d1-palette-basic50..950` (and `--d1-palette-dark50..950` inside `.d1-dark`) for descendant elements.

```html
<!-- Root app with dark mode and a section-level palette override -->
<div class="d1-main d1-dark">
  <section class="d1-layout d1-palette--emerald">
    <div class="d1-grid">...</div>
  </section>
</div>
```

---

## 3. Fonts & Icons (`src/styles/Ui/icon.css`)

`@dxtmisha/d1` typography and icon components expect `Roboto` (`400`, `500`, `600`) and Material icon fonts (`Material Icons`, `Material Icons Two Tone`, `Material Symbols Outlined`), declared in `src/styles/Ui/icon.css`. Ensure these fonts are loaded in your app HTML or CSS if not already included globally.
