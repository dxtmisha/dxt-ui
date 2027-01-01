import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsThemeSwitch.stories-DxXWAmp0.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsThemeSwitch`,description:`CMS color theme switcher (Auto / Light / Dark)`,story:l}),`
`,m.jsxs(n.p,{children:[`Compact CMS color theme switcher composed strictly through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(n.code,{children:`segment-control`}),`) and backed by `,m.jsx(n.code,{children:`useCmsTheme`}),`, designed to fit inside user profile menus, account popovers, and settings panels.`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Switches between `,m.jsx(n.code,{children:`auto`}),` (OS `,m.jsx(n.code,{children:`prefers-color-scheme`}),`), `,m.jsx(n.code,{children:`light`}),`, and `,m.jsx(n.code,{children:`dark`}),` modes`]}),`
`,m.jsxs(n.li,{children:[`Persists user selection across reloads and tabs via SSR-safe `,m.jsx(n.code,{children:`useStorageRef`}),` (`,m.jsx(n.code,{children:`cms-theme`}),`)`]}),`
`,m.jsxs(n.li,{children:[`Automatically toggles the `,m.jsx(n.code,{children:`d1-dark`}),` class on `,m.jsx(n.code,{children:`document.documentElement`}),` in browser runtimes`]}),`
`,m.jsxs(n.li,{children:[`Renders exclusively via `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(n.code,{children:`cell`}),` + `,m.jsx(n.code,{children:`segment-control-icon`}),`) with zero direct UI library imports`]}),`
`,m.jsxs(n.li,{children:[`Localizes all labels and `,m.jsx(n.code,{children:`aria-label`}),` across 16 languages via `,m.jsx(n.code,{children:`useTranslateRef`})]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsx(n.li,{children:`Profile dropdown menu theme customization row`}),`
`,m.jsx(n.li,{children:`Admin panel top-bar settings popover`}),`
`,m.jsx(n.li,{children:`User account appearance preferences`}),`
`]}),`
`,m.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,m.jsxs(n.p,{children:[`Register `,m.jsx(n.code,{children:`cmsComponentList`}),` in `,m.jsx(n.code,{children:`ComponentStorage`}),` during application startup and place `,m.jsx(n.code,{children:`CmsThemeSwitch`}),` inside your profile menu or settings panel.`]}),`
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
`,m.jsx(n.h2,{id:`props`,children:`Props`}),`
`,m.jsxs(n.p,{children:[`| Prop | Type | Default | Description |
|---|---|---|---|
| `,m.jsx(n.code,{children:`disabled`}),` | `,m.jsx(n.code,{children:`boolean`}),` | `,m.jsx(n.code,{children:`false`}),` | Disables all theme mode options |`]}),`
`,m.jsx(n.h2,{id:`events`,children:`Events`}),`
`,m.jsxs(n.p,{children:[`| Event | Payload | Description |
|---|---|---|
| `,m.jsx(n.code,{children:`change`}),` | `,m.jsx(n.code,{children:`[theme: CmsTheme]`}),` | Emitted when the user selects a new theme mode (`,m.jsx(n.code,{children:`'auto'`}),`, `,m.jsx(n.code,{children:`'light'`}),`, or `,m.jsx(n.code,{children:`'dark'`}),`) |`]}),`
`,m.jsx(n.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cell`}),` — Row layout displaying the localized theme label (`,m.jsx(n.code,{children:`cms-theme-aria`}),`) with the switcher in `,m.jsx(n.code,{children:`#trailing`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`segment-control-icon`}),` — Icon-only segmented control (`,m.jsx(n.code,{children:`adaptive: 'iconAlways'`}),`) registered in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`}),`, resolving `,m.jsx(n.code,{children:`theme-auto`}),` (`,m.jsx(n.code,{children:`brightness_auto`}),`), `,m.jsx(n.code,{children:`theme-light`}),` (`,m.jsx(n.code,{children:`light_mode`}),`), and `,m.jsx(n.code,{children:`theme-dark`}),` (`,m.jsx(n.code,{children:`dark_mode`}),`) icons via `,m.jsx(n.code,{children:`CmsIcon`}),` (overridable via `,m.jsx(n.code,{children:`initCms({ icons })`}),` or `,m.jsx(n.code,{children:`CmsIcon.setList(...)`}),`)`]}),`
`]}),`
`,m.jsx(n.h2,{id:`localization`,children:`Localization`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-theme-aria`}),` — Accessible label for the theme switcher (`,m.jsx(n.code,{children:`aria-label`}),`)`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-theme-auto`}),` — System/automatic theme option label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-theme-light`}),` — Light theme option label`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`cms-theme-dark`}),` — Dark theme option label`]}),`
`]}),`
`,m.jsx(n.h2,{id:`global-configuration`,children:`Global Configuration`}),`
`,m.jsxs(n.p,{children:[`Visibility and dark-mode CSS class resolution are controlled via `,m.jsx(n.code,{children:`initCmsGlobal`}),` (`,m.jsx(n.code,{children:`GlobalServer`}),`):`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.design`}),` (`,m.jsx(n.code,{children:`'cms:design'`}),`, default: `,m.jsx(n.code,{children:`'d1'`}),`) — Active design system prefix used to build `,m.jsx(n.code,{children:"${design}-dark"})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.themeDarkClass`}),` (`,m.jsx(n.code,{children:`'cms:theme-dark-class'`}),`, optional) — Explicit dark mode CSS class overriding `,m.jsx(n.code,{children:"${design}-dark"})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`CmsGlobalKey.themeSwitch`}),` (`,m.jsx(n.code,{children:`'cms:theme-switch'`}),`, default: `,m.jsx(n.code,{children:`true`}),`) — Controls whether the theme switcher is displayed`]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};