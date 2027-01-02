import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/TranslateFile - Translation File Management`}),`
`,c.jsx(t.h1,{id:`translatefile-class`,children:`TranslateFile Class`}),`
`,c.jsx(t.p,{children:`A class for managing translation data from external files. It supports lazy loading of translation packs, automatic locale matching, and internal caching to optimize performance and reduce redundant file processing.`}),`
`,c.jsxs(t.p,{children:[`Unlike static utilities, `,c.jsx(t.code,{children:`TranslateFile`}),` is an instantiable class, allowing for multiple translation sets with independent locale and location settings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Loading`}),` — Supports asynchronous loading of translation files only when they are needed for the current locale.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Caching`}),` — Automatically caches the content of loaded files, preventing repetitive file reads or network requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Request Deduplication`}),` — Concurrent requests for the same locale share a single in-flight promise tracked by a unique identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Locale Prioritization`}),` — Intelligently selects the best-matching file based on location (Location > Language > Global).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Context`}),` — Supports custom location and language providers, defaulting to the global `,c.jsx(t.code,{children:`Geo`}),` settings.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`TranslateFile(data, location, language)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: TranslateDataFile | null`}),` — initial mapping of locales to file loaders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location: string | (() => string) = () => Geo.getLocation()`}),` — current location or a function returning it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language: string | (() => string) = () => Geo.getLanguage()`}),` — current language or a function returning it.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, Geo } from '@dxtmisha/functional-basic'

// 1. Simple initialization
const files = new TranslateFile({
  'en-US': () => import('./locales/en-US.json').then(module => module.default),
  'en': () => import('./locales/en.json').then(module => module.default),
  'global': () => import('./locales/global.json').then(module => module.default)
})

// 2. Custom context providers
const customFiles = new TranslateFile(
  {}, 
  () => 'fr-FR', 
  () => 'fr'
)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`data-retrieval`,children:`Data Retrieval`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>`}),` — Returns translations for the specified location and language. Omitted arguments use the current providers. It checks the internal cache before loading the file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFile(location?: string, language?: string): boolean`}),` — Checks for a file matching the specified location and language; omitted arguments use the current values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Returns the current location string (executes the provider if it's a function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Returns the current language string (executes the provider if it's a function).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data-management`,children:`Data Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data?: TranslateDataFile | null): void`}),` — Adds a mapping of locales to their respective translation file loaders (functions returning a Promise).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets the cache of loaded translation data and active promises.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`translatedatafile`,children:c.jsx(t.code,{children:`TranslateDataFile`})}),`
`,c.jsx(t.p,{children:`A collection of asynchronous loader functions indexed by locale/region strings:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key`}),`: Locale code (e.g., `,c.jsx(t.code,{children:`'en-US'`}),`, `,c.jsx(t.code,{children:`'ru'`}),`, `,c.jsx(t.code,{children:`'global'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value`}),`: Function returning a `,c.jsx(t.code,{children:`Promise`}),` of `,c.jsx(t.code,{children:`TranslateDataFileList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatedatafilelist`,children:c.jsx(t.code,{children:`TranslateDataFileList`})}),`
`,c.jsxs(t.p,{children:[`A simple key-value record of translations: `,c.jsx(t.code,{children:`Record<string, string>`}),`.`]}),`
`,c.jsx(t.h3,{id:`translatepromiseitem`,children:c.jsx(t.code,{children:`TranslatePromiseItem`})}),`
`,c.jsx(t.p,{children:`An item for tracking active translation loading promises:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Unique numeric request identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promise: Promise<TranslateDataFileList | undefined>`}),` — Active loading promise.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`integration-with-translateinstance`,children:`Integration with TranslateInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` captures the language and location when a request is queued. Locale placeholders in the API path are also resolved at that point. Different locales use separate batches; file selection and cache keys retain the original locale after asynchronous loading. A late response for a previous language stays in that language's cache.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, TranslateInstance } from '@dxtmisha/functional-basic'

const translationFiles = new TranslateFile({
  'en-US': () => Promise.resolve({ hello: 'Hello US' }),
  'en': () => Promise.resolve({ hello: 'Hello' })
})

const translate = new TranslateInstance(
  '/api/translate',
  'list',
  translationFiles
)

const message = await translate.get('hello')
`})}),`
`,c.jsxs(t.p,{children:[`One file is selected by location → language → global priority; dictionaries from different levels are not merged automatically. A loader returns the `,c.jsx(t.code,{children:`Record<string, string>`}),` itself, so the module import example reads `,c.jsx(t.code,{children:`default`}),`. Calling `,c.jsx(t.code,{children:`add()`}),` without data does nothing. Replacing a key through `,c.jsx(t.code,{children:`add()`}),` and calling `,c.jsx(t.code,{children:`reset()`}),` prevent old loads from writing to the new cache; an existing call still receives its own result. `,c.jsx(t.code,{children:`reset()`}),` preserves loaders.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};