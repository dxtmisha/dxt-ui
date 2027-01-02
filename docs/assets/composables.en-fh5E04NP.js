import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/4. Reactive Hooks (Composables)`}),`
`,c.jsx(t.h1,{id:`reactive-hooks-composables`,children:`Reactive Hooks (Composables)`}),`
`,c.jsxs(t.p,{children:[`A set of tools for working with browser APIs, storage, and internationalization in the reactive style of `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`features`,children:`Features`}),`
`,c.jsx(t.p,{children:`The core idea of these hooks is to provide a simple and reliable interface for working with external data and state. They automatically synchronize values with storage, track changes in other tabs, and ensure instant UI updates when global settings (such as language or currency) change.`}),`
`,c.jsx(t.h2,{id:`available-hooks`,children:`Available Hooks`}),`
`,c.jsx(t.h3,{id:`data-storage`,children:`Data Storage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useStorageRef`}),` — Reactive wrapper for `,c.jsx(t.code,{children:`localStorage`}),`. Supports TTL (cache) and cross-tab synchronization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSessionRef`}),` — For working with `,c.jsx(t.code,{children:`sessionStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCookieRef`}),` — Reactive cookie management.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`internationalization-i18n`,children:`Internationalization (I18n)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTranslateRef`}),` — Reactive retrieval of translation strings. Automatically updates when the language is changed in `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useGeoIntlRef`}),` — Formatting of numbers, currencies, and dates based on the current locale.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data-processing-and-search`,children:`Data Processing and Search`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useSearchRef`}),` — Client-side search for data arrays with support for multi-column filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useFormattersRef`}),` — Bulk formatting of object lists based on predefined rules.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`browser-apis-and-state`,children:`Browser APIs and State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useBroadcastValueRef`}),` — Data transfer and synchronization between windows/tabs via `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useHashRef`}),` — Reactive management of the URL hash (`,c.jsx(t.code,{children:`window.location.hash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useQueryRef`}),` — Reactive management of the URL query parameters (`,c.jsx(t.code,{children:`window.location.search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useLoadingRef`}),` — Easy management of loading states (local and global).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useScope`}),` — Management of lifecycle and operation execution within Vue 3 EffectScope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useTimerRef`}),` — Reactive countdown timer with formatted output and automatic cleanup on scope dispose.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-to-work-with-them`,children:`How to Work with Them`}),`
`,c.jsxs(t.p,{children:[`The hooks are designed to minimize boilerplate code. For example, when working with local storage, you don't need to manually call `,c.jsx(t.code,{children:`getItem`}),` and `,c.jsx(t.code,{children:`setItem`}),`. Just create a variable, and any changes to it will be automatically saved to `,c.jsx(t.code,{children:`localStorage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useStorageRef } from '@dxtmisha/functional'

// The 'theme' value will be automatically saved and loaded
const theme = useStorageRef('theme', 'light')

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
`})}),`
`,c.jsxs(t.p,{children:[`For internationalization, a combination of management classes and hooks is used. If you change the language via `,c.jsx(t.code,{children:`GeoRef.set()`}),`, all variables created via `,c.jsx(t.code,{children:`useTranslateRef`}),` will instantly update their values across the entire application without a page reload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useTranslateRef, useGeoIntlRef } from '@dxtmisha/functional'

const title = useTranslateRef(['main.title'] as const)
const intl = useGeoIntlRef()

// The formatted price will update itself when the currency or language changes
const priceDisplay = intl.currency(12500, 'RUB')
`})}),`
`,c.jsxs(t.p,{children:[`Search and formatting hooks (`,c.jsx(t.code,{children:`useSearchRef`}),`, `,c.jsx(t.code,{children:`useFormattersRef`}),`) are often used as building blocks for more complex tools like `,c.jsx(t.code,{children:`useApiManagementRef`}),`, but they can also be used independently for processing local data arrays.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useSearchRef } from '@dxtmisha/functional'

const items = ref([{ name: 'Apple' }, { name: 'Banana' }])
const search = ref('')

const { listSearch } = useSearchRef(items, ['name'], search)
// listSearch will always contain only the filtered items
`})}),`
`,c.jsx(t.p,{children:`This approach allows you to build interfaces declaratively: you describe what data you need and how it should be linked, and the hooks take care of all the synchronization and updating work.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};