import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsThemeSwitch.stories-BjLiE11e.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsThemeSwitch`,description:`CMS color theme switcher (Auto / Light / Dark)`,story:l}),`
`,m.jsxs(t.p,{children:[`Compact CMS color theme switcher composed strictly through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(t.code,{children:`segment-control`}),`) and backed by `,m.jsx(t.code,{children:`useCmsTheme`}),`, designed to fit inside user profile menus, account popovers, and settings panels.`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Switches between `,m.jsx(t.code,{children:`auto`}),` (OS `,m.jsx(t.code,{children:`prefers-color-scheme`}),`), `,m.jsx(t.code,{children:`light`}),`, and `,m.jsx(t.code,{children:`dark`}),` modes`]}),`
`,m.jsxs(t.li,{children:[`Persists user selection across reloads and tabs via SSR-safe `,m.jsx(t.code,{children:`useStorageRef`}),` (`,m.jsx(t.code,{children:`cms-theme`}),`)`]}),`
`,m.jsxs(t.li,{children:[`Automatically toggles the `,m.jsx(t.code,{children:`d1-dark`}),` class on `,m.jsx(t.code,{children:`document.documentElement`}),` in browser runtimes`]}),`
`,m.jsxs(t.li,{children:[`Renders exclusively via `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(t.code,{children:`cell`}),` + `,m.jsx(t.code,{children:`segment-control-icon`}),`) with zero direct UI library imports`]}),`
`,m.jsxs(t.li,{children:[`Localizes all labels and `,m.jsx(t.code,{children:`aria-label`}),` across 16 languages via `,m.jsx(t.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsx(t.li,{children:`Profile dropdown menu theme customization row`}),`
`,m.jsx(t.li,{children:`Admin panel top-bar settings popover`}),`
`,m.jsx(t.li,{children:`User account appearance preferences`}),`
`]}),`
`,m.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(t.p,{children:[`Register `,m.jsx(t.code,{children:`cmsComponentList`}),` in `,m.jsx(t.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(t.code,{children:`CmsThemeSwitch`}),` inside your profile menu or settings panel.`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { CmsThemeSwitch, cmsComponentList } from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)
<\/script>

<template>
<CmsThemeSwitch />
</template>
`,language:`html`}),`
`,m.jsx(t.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(t.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(t.code,{children:`disabled`}),` | `,m.jsx(t.code,{children:`boolean`}),` | `,m.jsx(t.code,{children:`false`}),` | Disables all theme mode options |`]}),`
`,m.jsx(t.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(t.p,{children:[`| Event | Payload | Description |
|---|---|---|
| `,m.jsx(t.code,{children:`change`}),` | `,m.jsx(t.code,{children:`[theme: CmsTheme]`}),` | Emitted when the user selects a new theme mode (`,m.jsx(t.code,{children:`'auto'`}),`, `,m.jsx(t.code,{children:`'light'`}),`, or `,m.jsx(t.code,{children:`'dark'`}),`) |`]}),`
`,m.jsx(t.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cell`}),` — Row layout displaying the localized theme label (`,m.jsx(t.code,{children:`cms-theme-aria`}),`) with the switcher in `,m.jsx(t.code,{children:`#trailing`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`segment-control-icon`}),` — Icon-only segmented control (`,m.jsx(t.code,{children:`adaptive: 'iconAlways'`}),`) registered in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`}),`, resolving `,m.jsx(t.code,{children:`theme-auto`}),` (`,m.jsx(t.code,{children:`brightness_auto`}),`), `,m.jsx(t.code,{children:`theme-light`}),` (`,m.jsx(t.code,{children:`light_mode`}),`), and `,m.jsx(t.code,{children:`theme-dark`}),` (`,m.jsx(t.code,{children:`dark_mode`}),`) icons via `,m.jsx(t.code,{children:`CmsIcon`}),` (overridable via `,m.jsx(t.code,{children:`initCms({ icons })`}),` or `,m.jsx(t.code,{children:`CmsIcon.setList(...)`}),`)`]}),`
`]}),`
`,m.jsx(t.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-theme-aria`}),` — Accessible label for the theme switcher (`,m.jsx(t.code,{children:`aria-label`}),`)`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-theme-auto`}),` — System/automatic theme option label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-theme-light`}),` — Light theme option label`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`cms-theme-dark`}),` — Dark theme option label`]}),`
`]}),`
`,m.jsx(t.h2,{id:`global-configuration`,children:`Global Configuration`}),`
`,m.jsxs(t.p,{children:[`Visibility and dark-mode CSS class resolution are controlled via `,m.jsx(t.code,{children:`initCmsGlobal`}),` (`,m.jsx(t.code,{children:`GlobalServer`}),`):`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.design`}),` (`,m.jsx(t.code,{children:`'cms:design'`}),`, default: `,m.jsx(t.code,{children:`'d1'`}),`) — Active design system prefix used to build `,m.jsx(t.code,{children:"${design}-dark"})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.themeDarkClass`}),` (`,m.jsx(t.code,{children:`'cms:theme-dark-class'`}),`, optional) — Explicit dark mode CSS class overriding `,m.jsx(t.code,{children:"${design}-dark"})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`CmsGlobalKey.themeSwitch`}),` (`,m.jsx(t.code,{children:`'cms:theme-switch'`}),`, default: `,m.jsx(t.code,{children:`true`}),`) — Controls whether the theme switcher is displayed`]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};