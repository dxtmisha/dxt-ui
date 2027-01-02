import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Translate - Translation and Text Management`}),`
`,c.jsx(t.h1,{id:`translate-class`,children:`Translate Class`}),`
`,c.jsxs(t.p,{children:[`A static wrapper for a default instance of the `,c.jsx(t.code,{children:`TranslateInstance`}),` class. It manages translations and localized text at a global level, providing tools for retrieving, caching, and displaying content with template support and automatic locale detection.`]}),`
`,c.jsxs(t.p,{children:[`The translation dictionary is intentionally shared by all users, including SSR requests. User identity does not determine its contents; the locale selects the text. `,c.jsx(t.code,{children:`Translate.getItem()`}),` returns one shared instance.`]}),`
`,c.jsx(t.h2,{id:`relationship-with-translateinstance`,children:`Relationship with TranslateInstance`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Translate`}),` class acts as a global, pre-configured interface for `,c.jsx(t.code,{children:`TranslateInstance`}),`. All static methods call the corresponding methods on an internal instance (`,c.jsx(t.code,{children:`Translate.getItem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[`While `,c.jsx(t.code,{children:`Translate`}),` is suitable for most application-wide translation needs, you can create independent translation environments using `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Batch Loading`}),` — Intelligently groups translation requests, sending them as a single pack 160ms after being queued.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Templates`}),` — Supports positional markers `,c.jsx(t.code,{children:`%d`}),`–`,c.jsx(t.code,{children:`%v`}),` for arrays and named keys `,c.jsx(t.code,{children:`{key}`}),` for objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sync and Async Access`}),` — Methods for instant text retrieval from cache (`,c.jsx(t.code,{children:`getSync`}),`) or retrieval that awaits loading (`,c.jsx(t.code,{children:`get`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Cache`}),` — Stores translations scoped to the current locale and supports fallbacks (Location > Language > Global).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`The class is static and does not require instantiation. Configuration applies to the global translation instance.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Translate } from '@dxtmisha/functional-basic'

// Configure API URL for the global instance
Translate.setUrl('/api/v1/translate')

// Preload necessary texts
await Translate.add(['welcome', 'auth.login'])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: TranslateConfig): void`}),` — Applies the supplied settings; empty `,c.jsx(t.code,{children:`url`}),` and `,c.jsx(t.code,{children:`propsName`}),` are ignored, while `,c.jsx(t.code,{children:`readApi: false`}),` is preserved.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Changes the API endpoint for fetching translations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): void`}),` — Changes the property name used in the API request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): void`}),` — Enables or disables fetching translations from the API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translation-retrieval`,children:`Translation Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): TranslateInstance`}),` — Returns the global singleton instance of `,c.jsx(t.code,{children:`TranslateInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async get(name: string, replacement?: string[] | Record<string, string | number>): Promise<string>`}),` — Asynchronously retrieves text. If not in cache and not on localhost, it attempts to load it from the server.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSync(name: string, first?: boolean, replacement?: string[] | Record<string, string | number>): string`}),` — Returns text from the cache. If `,c.jsx(t.code,{children:`first`}),` is `,c.jsx(t.code,{children:`true`}),`, returns a space `,c.jsx(t.code,{children:` `}),` if the text is missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList<T extends TranslateCode[]>(names: T): Promise<TranslateList<T>>`}),` — Retrieves a group of translations (asynchronous).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListSync<T extends TranslateCode[]>(names: T, first?: boolean): TranslateList<T>`}),` — Retrieves a group of translations from the cache (synchronous).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`batch-update`,children:`Batch Update`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async add(names: string | string[]): Promise<void>`}),` — Adds multiple codes to the queue for batch loading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSync(data: Record<string, string>): void`}),` — Directly adds translations to the cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async addNormalOrSync(data: Record<string, string>): Promise<void>`}),` — Adds translations directly on localhost, otherwise queues them for loading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByLocation(data: Record<string, Record<string, string>>): void`}),` — Adds translations for specific locations/locales.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addSyncByFile(data: TranslateDataFile): void`}),` — Adds translations from a file definition.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`static-vs-instance`,children:`Static vs Instance`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Usage`}),`: Use `,c.jsx(t.code,{children:`Translate`}),` for global access anywhere in the app. Use `,c.jsx(t.code,{children:`TranslateInstance`}),` for localized, independent instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State`}),`: `,c.jsx(t.code,{children:`Translate`}),` state is shared across the entire application. `,c.jsx(t.code,{children:`TranslateInstance`}),` provides isolated state for specific components or modules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Creation`}),`: `,c.jsx(t.code,{children:`Translate`}),` does not require instantiation (static wrapper). `,c.jsx(t.code,{children:`TranslateInstance`}),` is created via `,c.jsx(t.code,{children:`new TranslateInstance()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`standalone-instances`,children:`Standalone Instances`}),`
`,c.jsxs(t.p,{children:[`If you need to manage a separate set of translations (e.g., for a specific sub-application or a specialized widget), use `,c.jsx(t.code,{children:`TranslateInstance`}),` instead of the global `,c.jsx(t.code,{children:`Translate`}),` class.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateInstance, TranslateFile } from '@dxtmisha/functional-basic'

// 1. Create a specialized set of translation files
const widgetFiles = new TranslateFile({
  'en-US': () => import('./locales/widget.en-US.json').then(module => module.default)
})

// 2. Initialize a standalone translation instance
const widgetTranslate = new TranslateInstance(
  '/api/widget/translate', 
  'list', 
  widgetFiles
)

// 3. Use independently
const label = await widgetTranslate.get('widget.welcome')
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`translatecode`,children:c.jsx(t.code,{children:`TranslateCode`})}),`
`,c.jsx(t.p,{children:`A string (code name) or an array of strings. Arrays are used for template replacement:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — e.g., `,c.jsx(t.code,{children:`'welcome'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string[]`}),` — e.g., `,c.jsx(t.code,{children:`['welcome', 'Guest']`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatelist`,children:c.jsx(t.code,{children:`TranslateList`})}),`
`,c.jsx(t.p,{children:`A record where keys are translation codes and values are the resulting translated strings.`}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`working-with-templates`,children:`Working with Templates`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// In database: "Hello, {name}! You have {count} notifications."
const text = await Translate.get('user.notifications', { name: 'John', count: 5 })
// Result: "Hello, John! You have 5 notifications."
`})}),`
`,c.jsx(t.h3,{id:`batch-list-retrieval`,children:`Batch List Retrieval`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const labels = await Translate.getList([
  'home.title',
  ['home.welcome', 'Guest'], 
  'home.footer'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};