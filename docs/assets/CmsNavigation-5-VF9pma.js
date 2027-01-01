import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f,s,z as o}from"./blocks-C1quEkYq.js";import{n as a,t as u}from"./storybook-BUGJd5Xg.js";import{n as l,r,t as d}from"./CmsNavigation.stories-BClsn6VT.js";function i(n){let t={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsNavigation`,description:`CMS side navigation panel powered by Registry sections`,story:l}),`
`,m.jsxs(t.p,{children:[`Side navigation component for `,m.jsx(t.code,{children:`@dxtmisha/cms`}),` composed strictly through `,m.jsx(t.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(t.code,{children:`sidebar-navigation`}),` + `,m.jsx(t.code,{children:`navigation-panel`}),`). Top and bottom lists are populated reactively from active global `,m.jsx(t.code,{children:`Registry`}),` sections via `,m.jsx(t.code,{children:`useCmsSections()`}),`, while selected item, desktop compact mode, and mobile drawer visibility are controlled externally via `,m.jsx(t.code,{children:`useCmsNavigation()`}),`.`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Key Features:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Reactively reads active top and bottom sections from `,m.jsx(t.code,{children:`CmsNavigationGroup.top`}),` (`,m.jsx(t.code,{children:`cms:navigation-top`}),`) and `,m.jsx(t.code,{children:`CmsNavigationGroup.bottom`}),` (`,m.jsx(t.code,{children:`cms:navigation-bottom`}),`) via `,m.jsx(t.code,{children:`useCmsSections()`})]}),`
`,m.jsxs(t.li,{children:[`Translates item labels (`,m.jsx(t.code,{children:`label`}),`, `,m.jsx(t.code,{children:`labelShort`}),`) via `,m.jsx(t.code,{children:`Translate.getSync`}),` and `,m.jsx(t.code,{children:`computedByLanguage`}),`, and resolves logical CMS icons via `,m.jsx(t.code,{children:`CmsIcon.get(...)`})]}),`
`,m.jsxs(t.li,{children:[`Strips router-only fields (`,m.jsx(t.code,{children:`path`}),`, `,m.jsx(t.code,{children:`name`}),`, `,m.jsx(t.code,{children:`component`}),`, `,m.jsx(t.code,{children:`redirect`}),`, `,m.jsx(t.code,{children:`meta`}),`, `,m.jsx(t.code,{children:`children`}),`) before rendering navigation items`]}),`
`,m.jsxs(t.li,{children:[`Binds item `,m.jsx(t.code,{children:`onClick`}),` to `,m.jsx(t.code,{children:`Registry.execute(entry.id)`}),` when `,m.jsx(t.code,{children:`entry.execute`}),` is defined`]}),`
`,m.jsxs(t.li,{children:[`Adapts between a static desktop panel (full / compact rail) and a modal mobile sidebar drawer (`,m.jsx(t.code,{children:`D1Sidebar`}),` with `,m.jsx(t.code,{children:`adaptive: 'staticMd'`}),`), auto-closing on item click`]}),`
`,m.jsxs(t.li,{children:[`Controlled externally through reactive refs in `,m.jsx(t.code,{children:`useCmsNavigation()`}),` without component props, emits, or slots`]}),`
`]}),`
`,m.jsx(t.p,{children:m.jsx(t.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[`Primary left sidebar inside `,m.jsx(t.code,{children:`CmsLayoutDefault`})]}),`
`,m.jsx(t.li,{children:`Collapsible desktop navigation rail controlled from a top bar button`}),`
`,m.jsxs(t.li,{children:[`Responsive mobile slide-in navigation drawer controlled via `,m.jsx(t.code,{children:`toggleNavigationOpen`})]}),`
`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import { Registry } from '@dxtmisha/functional-basic'
import {
CmsNavigation,
CmsNavigationGroup,
cmsComponentList,
useCmsNavigation
} from '@dxtmisha/cms'

ComponentStorage.addList(cmsComponentList)

const { navigationSelected } = useCmsNavigation()
navigationSelected.value = 'dashboard'

Registry.addList([
{
  id: 'dashboard',
  group: CmsNavigationGroup.top,
  priority: 100,
  data: { label: 'Dashboard', labelShort: 'Home', icon: 'dashboard', path: '/dashboard' },
  execute: () => { navigationSelected.value = 'dashboard' }
},
{
  id: 'users',
  group: CmsNavigationGroup.top,
  priority: 90,
  data: { label: 'Users', icon: 'group', path: '/users' },
  execute: () => { navigationSelected.value = 'users' }
},
{
  id: 'settings',
  group: CmsNavigationGroup.bottom,
  priority: 10,
  data: { label: 'Settings', icon: 'settings', path: '/settings' },
  execute: () => { navigationSelected.value = 'settings' }
}
])
<\/script>

<template>
<CmsNavigation />
</template>
`,language:`html`}),`
`,m.jsxs(t.h2,{id:`external-navigation-state-usecmsnavigation`,children:[`External Navigation State (`,m.jsx(t.code,{children:`useCmsNavigation`}),`)`]}),`
`,m.jsxs(t.p,{children:[`All navigation state is managed externally through the request-isolated singleton `,m.jsx(t.code,{children:`useCmsNavigation()`}),` rather than component props or emits.`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`navigationSelected: Ref<string | undefined>`}),` — active navigation item key`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`navigationCompact: Ref<boolean>`}),` — desktop compact rail mode flag`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`navigationOpen: Ref<boolean>`}),` — mobile sidebar drawer open flag`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`toggleNavigationCompact(value?: unknown): void`}),` — toggles `,m.jsx(t.code,{children:`navigationCompact`}),`, or sets it explicitly when passed a `,m.jsx(t.code,{children:`boolean`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`toggleNavigationOpen(value?: unknown): void`}),` — toggles `,m.jsx(t.code,{children:`navigationOpen`}),`, or sets it explicitly when passed a `,m.jsx(t.code,{children:`boolean`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`resetNavigation(): void`}),` — resets `,m.jsx(t.code,{children:`navigationSelected`}),`, `,m.jsx(t.code,{children:`navigationCompact`}),`, and `,m.jsx(t.code,{children:`navigationOpen`}),` to defaults`]}),`
`]}),`
`,m.jsx(c,{code:`
<script setup lang="ts">
import { CmsNavigation, useCmsNavigation } from '@dxtmisha/cms'

const {
navigationCompact,
navigationOpen,
toggleNavigationCompact,
toggleNavigationOpen
} = useCmsNavigation()
<\/script>

<template>
<div class="wiki-storybook-flex">
  <button class="wiki-storybook-button" @click="toggleNavigationCompact">
    Compact: {{ navigationCompact }}
  </button>
  <button class="wiki-storybook-button" @click="toggleNavigationOpen">
    Mobile Open: {{ navigationOpen }}
  </button>
</div>

<CmsNavigation />
</template>
`,language:`html`}),`
`,m.jsxs(t.h2,{id:`registry-sections-usecmssections`,children:[`Registry Sections (`,m.jsx(t.code,{children:`useCmsSections`}),`)`]}),`
`,m.jsxs(t.p,{children:[`Navigation lists and `,m.jsx(t.code,{children:`vue-router`}),` routes are derived reactively from active global `,m.jsx(t.code,{children:`Registry`}),` entries in `,m.jsx(t.code,{children:`CmsNavigationGroup.top`}),` and `,m.jsx(t.code,{children:`CmsNavigationGroup.bottom`}),`.`]}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sectionsTopEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>`}),` — active top-group registry entries sorted by descending priority`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sectionsBottomEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>`}),` — active bottom-group registry entries sorted by descending priority`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sectionsListTop: ComputedRef<CmsNavigationItemRecord[]>`}),` — localized top menu items with resolved icons and `,m.jsx(t.code,{children:`onClick`}),` handlers`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sectionsListBottom: ComputedRef<CmsNavigationItemRecord[]>`}),` — localized bottom menu items with resolved icons and `,m.jsx(t.code,{children:`onClick`}),` handlers`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sectionsRoutes: ComputedRef<RouteRecordRaw[]>`}),` — flat list of route records for `,m.jsx(t.code,{children:`initCmsRouter`}),` (excluding entries with `,m.jsx(t.code,{children:`href`}),` or `,m.jsx(t.code,{children:`execute`}),`)`]}),`
`]}),`
`,m.jsx(t.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`sidebar-navigation`}),` — `,m.jsx(t.code,{children:`D1Sidebar`}),` with `,m.jsx(t.code,{children:`adaptive: 'staticMd'`}),` registered in `,m.jsx(t.code,{children:`cmsComponentAppearanceList.ts`})]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.code,{children:`navigation-panel`}),` — base `,m.jsx(t.code,{children:`D1NavigationPanel`}),` registered in `,m.jsx(t.code,{children:`cmsComponentBasicList.ts`})]}),`
`]})]})}function p(n={}){let{wrapper:t}={...o(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(i,{...n})}):i(n)}var m;function h(){return(h=n((()=>{m=e(),t(),f(),a(),r()})))()}h();export{p as default};