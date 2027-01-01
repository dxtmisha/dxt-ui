import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f,s}from"./blocks-umuVUz35.js";import{n as o,t as u}from"./storybook-CgyWwr21.js";import{n as l,r,t as d}from"./CmsNavigation.stories-AzsUlWru.js";function a(e){let n={code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:d}),`
`,m.jsx(u,{name:`CmsNavigation`,description:`CMS side navigation panel powered by Registry sections`,story:l}),`
`,m.jsxs(n.p,{children:[`Side navigation component for `,m.jsx(n.code,{children:`@dxtmisha/cms`}),` composed strictly through `,m.jsx(n.code,{children:`ComponentStorageOutlet`}),` (`,m.jsx(n.code,{children:`sidebar-navigation`}),` + `,m.jsx(n.code,{children:`navigation-panel`}),`). Top and bottom lists are populated reactively from active global `,m.jsx(n.code,{children:`Registry`}),` sections via `,m.jsx(n.code,{children:`useCmsSections()`}),`, while selected item, desktop compact mode, and mobile drawer visibility are controlled externally via `,m.jsx(n.code,{children:`useCmsNavigation()`}),`.`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Key Features:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Reactively reads active top and bottom sections from `,m.jsx(n.code,{children:`CmsNavigationGroup.top`}),` (`,m.jsx(n.code,{children:`cms:navigation-top`}),`) and `,m.jsx(n.code,{children:`CmsNavigationGroup.bottom`}),` (`,m.jsx(n.code,{children:`cms:navigation-bottom`}),`) via `,m.jsx(n.code,{children:`useCmsSections()`})]}),`
`,m.jsxs(n.li,{children:[`Translates item labels (`,m.jsx(n.code,{children:`label`}),`, `,m.jsx(n.code,{children:`labelShort`}),`) via `,m.jsx(n.code,{children:`Translate.getSync`}),` and `,m.jsx(n.code,{children:`computedByLanguage`}),`, and resolves logical CMS icons via `,m.jsx(n.code,{children:`CmsIcon.get(...)`})]}),`
`,m.jsxs(n.li,{children:[`Strips router-only fields (`,m.jsx(n.code,{children:`path`}),`, `,m.jsx(n.code,{children:`name`}),`, `,m.jsx(n.code,{children:`component`}),`, `,m.jsx(n.code,{children:`redirect`}),`, `,m.jsx(n.code,{children:`meta`}),`, `,m.jsx(n.code,{children:`children`}),`) before rendering navigation items`]}),`
`,m.jsxs(n.li,{children:[`Binds item `,m.jsx(n.code,{children:`onClick`}),` to `,m.jsx(n.code,{children:`Registry.execute(entry.id)`}),` when `,m.jsx(n.code,{children:`entry.execute`}),` is defined`]}),`
`,m.jsxs(n.li,{children:[`Adapts between a static desktop panel (full / compact rail) and a modal mobile sidebar drawer (`,m.jsx(n.code,{children:`D1Sidebar`}),` with `,m.jsx(n.code,{children:`adaptive: 'staticMd'`}),`), auto-closing on item click`]}),`
`,m.jsxs(n.li,{children:[`Controlled externally through reactive refs in `,m.jsx(n.code,{children:`useCmsNavigation()`}),` without component props, emits, or slots`]}),`
`]}),`
`,m.jsx(n.p,{children:m.jsx(n.strong,{children:`Typical Use Cases:`})}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[`Primary left sidebar inside `,m.jsx(n.code,{children:`CmsLayoutDefault`})]}),`
`,m.jsx(n.li,{children:`Collapsible desktop navigation rail controlled from a top bar button`}),`
`,m.jsxs(n.li,{children:[`Responsive mobile slide-in navigation drawer controlled via `,m.jsx(n.code,{children:`toggleNavigationOpen`})]}),`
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
`,m.jsxs(n.h2,{id:`external-navigation-state-usecmsnavigation`,children:[`External Navigation State (`,m.jsx(n.code,{children:`useCmsNavigation`}),`)`]}),`
`,m.jsxs(n.p,{children:[`All navigation state is managed externally through the request-isolated singleton `,m.jsx(n.code,{children:`useCmsNavigation()`}),` rather than component props or emits.`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`navigationSelected: Ref<string | undefined>`}),` — active navigation item key`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`navigationCompact: Ref<boolean>`}),` — desktop compact rail mode flag`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`navigationOpen: Ref<boolean>`}),` — mobile sidebar drawer open flag`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`toggleNavigationCompact(value?: unknown): void`}),` — toggles `,m.jsx(n.code,{children:`navigationCompact`}),`, or sets it explicitly when passed a `,m.jsx(n.code,{children:`boolean`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`toggleNavigationOpen(value?: unknown): void`}),` — toggles `,m.jsx(n.code,{children:`navigationOpen`}),`, or sets it explicitly when passed a `,m.jsx(n.code,{children:`boolean`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`resetNavigation(): void`}),` — resets `,m.jsx(n.code,{children:`navigationSelected`}),`, `,m.jsx(n.code,{children:`navigationCompact`}),`, and `,m.jsx(n.code,{children:`navigationOpen`}),` to defaults`]}),`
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
`,m.jsxs(n.h2,{id:`registry-sections-usecmssections`,children:[`Registry Sections (`,m.jsx(n.code,{children:`useCmsSections`}),`)`]}),`
`,m.jsxs(n.p,{children:[`Navigation lists and `,m.jsx(n.code,{children:`vue-router`}),` routes are derived reactively from active global `,m.jsx(n.code,{children:`Registry`}),` entries in `,m.jsx(n.code,{children:`CmsNavigationGroup.top`}),` and `,m.jsx(n.code,{children:`CmsNavigationGroup.bottom`}),`.`]}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sectionsTopEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>`}),` — active top-group registry entries sorted by descending priority`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sectionsBottomEntries: ComputedRef<RegistryItem<CmsNavigationItemData>[]>`}),` — active bottom-group registry entries sorted by descending priority`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sectionsListTop: ComputedRef<CmsNavigationItemRecord[]>`}),` — localized top menu items with resolved icons and `,m.jsx(n.code,{children:`onClick`}),` handlers`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sectionsListBottom: ComputedRef<CmsNavigationItemRecord[]>`}),` — localized bottom menu items with resolved icons and `,m.jsx(n.code,{children:`onClick`}),` handlers`]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sectionsRoutes: ComputedRef<RouteRecordRaw[]>`}),` — flat list of route records for `,m.jsx(n.code,{children:`initCmsRouter`}),` (excluding entries with `,m.jsx(n.code,{children:`href`}),` or `,m.jsx(n.code,{children:`execute`}),`)`]}),`
`]}),`
`,m.jsx(n.h2,{id:`registered-ui-components`,children:`Registered UI Components`}),`
`,m.jsxs(n.ul,{children:[`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`sidebar-navigation`}),` — `,m.jsx(n.code,{children:`D1Sidebar`}),` with `,m.jsx(n.code,{children:`adaptive: 'staticMd'`}),` registered in `,m.jsx(n.code,{children:`cmsComponentAppearanceList.ts`})]}),`
`,m.jsxs(n.li,{children:[m.jsx(n.code,{children:`navigation-panel`}),` — base `,m.jsx(n.code,{children:`D1NavigationPanel`}),` registered in `,m.jsx(n.code,{children:`cmsComponentBasicList.ts`})]}),`
`]})]})}function p(e={}){let{wrapper:n}={...i(),...e.components};return n?m.jsx(n,{...e,children:m.jsx(a,{...e})}):a(e)}var m;function h(){return(h=e((()=>{m=t(),n(),f(),o(),r()})))()}h();export{p as default};