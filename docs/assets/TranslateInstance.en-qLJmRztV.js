import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/TranslateInstance - Translation Instance`}),`
`,c.jsx(t.h1,{id:`translateinstance-class`,children:`TranslateInstance Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` stores translations and loads missing text from `,c.jsx(t.code,{children:`TranslateFile`}),` or an API. Each instance owns its cache and queue.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Batch loading`}),` — missing codes are combined with a `,c.jsx(t.code,{children:`160`}),` ms delay.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Captured locale`}),` — each batch retains its original language, location, and API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Retry after failure`}),` — unsuccessful responses are not cached; a later call can retry loading.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string = '/api/translate'`}),` — API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName: string = 'list'`}),` — request property containing codes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`files: TranslateFile = new TranslateFile()`}),` — loaders and locale providers.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`retrieving-translations`,children:`Retrieving Translations`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Returns cached text or awaits loading. Falls back to the code when no translation is available.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — translation code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — values for `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getsync`,children:c.jsx(t.code,{children:`getSync`})}),`
`,c.jsx(t.p,{children:`Reads only the current cache, without loading.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — translation code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — for missing text, `,c.jsx(t.code,{children:`true`}),` returns one space and `,c.jsx(t.code,{children:`false`}),` returns its code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — values for `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Retrieves text asynchronously. The result key is the code, including for `,c.jsx(t.code,{children:`[code, ...replacement]`}),` entries.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — codes or `,c.jsx(t.code,{children:`[code, ...replacement]`}),` arrays.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(t.h4,{id:`getlistsync`,children:c.jsx(t.code,{children:`getListSync`})}),`
`,c.jsx(t.p,{children:`Reads a list from the cache; an empty list returns an empty object.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — codes or `,c.jsx(t.code,{children:`[code, ...replacement]`}),` arrays.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — for missing text, `,c.jsx(t.code,{children:`true`}),` returns one space and `,c.jsx(t.code,{children:`false`}),` returns its code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(t.h3,{id:`adding-data`,children:`Adding Data`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Queues missing codes and resolves after the batch is processed.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: string | string[]`}),` — codes to load.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(t.h4,{id:`addnormalorsync`,children:c.jsx(t.code,{children:`addNormalOrSync`})}),`
`,c.jsx(t.p,{children:`Writes the supplied text on localhost; otherwise requests its missing codes from the API/file.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — text by code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsync`,children:c.jsx(t.code,{children:`addSync`})}),`
`,c.jsx(t.p,{children:`Writes nonempty strings for the current location, replacing existing values.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — text by code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbyfile`,children:c.jsx(t.code,{children:`addSyncByFile`})}),`
`,c.jsxs(t.p,{children:[`Registers lazy file loaders through `,c.jsx(t.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: TranslateDataFile`}),` — loaders by locale.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbylocation`,children:c.jsx(t.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(t.p,{children:[`Adds missing keys from location, language, and `,c.jsx(t.code,{children:`global`}),` dictionaries.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, Record<string, string>>`}),` — dictionaries by locale.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — sets the API path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): this`}),` — sets the request property.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): this`}),` — enables or disables API loading; file loaders remain available.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateCode = string | string[]`}),` — a code or code with positional replacements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateList<T>`}),` — an object of strings indexed by the requested codes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateDataFile`}),` — functions returning `,c.jsx(t.code,{children:`Promise<Record<string, string>>`}),`, indexed by locale.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`loading-and-cache`,children:`Loading and Cache`}),`
`,c.jsxs(t.p,{children:[`Cache lookup follows location → language → `,c.jsx(t.code,{children:`global`}),`; empty text is treated as missing. A successful dictionary without a requested key records that absence to avoid repeated loading. An API failure or rejected request creates no such entry; the error is routed to `,c.jsx(t.code,{children:`ErrorCenter`}),` and the current `,c.jsx(t.code,{children:`get()`}),` returns the code.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get()`}),` does not start loading on localhost. An explicit `,c.jsx(t.code,{children:`add()`}),` starts batch processing and can load a file. `,c.jsx(t.code,{children:`getSync()`}),` and `,c.jsx(t.code,{children:`getListSync()`}),` always read the cache. Interpolation returns a string without HTML encoding.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};