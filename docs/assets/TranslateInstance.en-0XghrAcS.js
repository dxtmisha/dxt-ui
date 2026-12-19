import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/TranslateInstance - Translation Instance`}),`
`,c.jsx(n.h1,{id:`translateinstance-class`,children:`TranslateInstance Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TranslateInstance`}),` stores translations and loads missing text from `,c.jsx(n.code,{children:`TranslateFile`}),` or an API. Each instance owns its cache and queue.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Batch loading`}),` — missing codes are combined with a `,c.jsx(n.code,{children:`160`}),` ms delay.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Captured locale`}),` — each batch retains its original language, location, and API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Retry after failure`}),` — unsuccessful responses are not cached; a later call can retry loading.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string = '/api/translate'`}),` — API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName: string = 'list'`}),` — request property containing codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files: TranslateFile = new TranslateFile()`}),` — loaders and locale providers.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`retrieving-translations`,children:`Retrieving Translations`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Returns cached text or awaits loading. Falls back to the code when no translation is available.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — translation code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — values for `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getsync`,children:c.jsx(n.code,{children:`getSync`})}),`
`,c.jsx(n.p,{children:`Reads only the current cache, without loading.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — translation code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — for missing text, `,c.jsx(n.code,{children:`true`}),` returns one space and `,c.jsx(n.code,{children:`false`}),` returns its code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — values for `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Retrieves text asynchronously. The result key is the code, including for `,c.jsx(n.code,{children:`[code, ...replacement]`}),` entries.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — codes or `,c.jsx(n.code,{children:`[code, ...replacement]`}),` arrays.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(n.h4,{id:`getlistsync`,children:c.jsx(n.code,{children:`getListSync`})}),`
`,c.jsx(n.p,{children:`Reads a list from the cache; an empty list returns an empty object.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — codes or `,c.jsx(n.code,{children:`[code, ...replacement]`}),` arrays.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — for missing text, `,c.jsx(n.code,{children:`true`}),` returns one space and `,c.jsx(n.code,{children:`false`}),` returns its code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(n.h3,{id:`adding-data`,children:`Adding Data`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Queues missing codes and resolves after the batch is processed.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: string | string[]`}),` — codes to load.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(n.h4,{id:`addnormalorsync`,children:c.jsx(n.code,{children:`addNormalOrSync`})}),`
`,c.jsx(n.p,{children:`Writes the supplied text on localhost; otherwise requests its missing codes from the API/file.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — text by code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsync`,children:c.jsx(n.code,{children:`addSync`})}),`
`,c.jsx(n.p,{children:`Writes nonempty strings for the current location, replacing existing values.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — text by code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbyfile`,children:c.jsx(n.code,{children:`addSyncByFile`})}),`
`,c.jsxs(n.p,{children:[`Registers lazy file loaders through `,c.jsx(n.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: TranslateDataFile`}),` — loaders by locale.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbylocation`,children:c.jsx(n.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(n.p,{children:[`Adds missing keys from location, language, and `,c.jsx(n.code,{children:`global`}),` dictionaries.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, Record<string, string>>`}),` — dictionaries by locale.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): this`}),` — sets the API path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPropsName(name: string): this`}),` — sets the request property.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setReadApi(value: boolean): this`}),` — enables or disables API loading; file loaders remain available.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateCode = string | string[]`}),` — a code or code with positional replacements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateList<T>`}),` — an object of strings indexed by the requested codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateDataFile`}),` — functions returning `,c.jsx(n.code,{children:`Promise<Record<string, string>>`}),`, indexed by locale.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`loading-and-cache`,children:`Loading and Cache`}),`
`,c.jsxs(n.p,{children:[`Cache lookup follows location → language → `,c.jsx(n.code,{children:`global`}),`; empty text is treated as missing. A successful dictionary without a requested key records that absence to avoid repeated loading. An API failure or rejected request creates no such entry; the error is routed to `,c.jsx(n.code,{children:`ErrorCenter`}),` and the current `,c.jsx(n.code,{children:`get()`}),` returns the code.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get()`}),` does not start loading on localhost. An explicit `,c.jsx(n.code,{children:`add()`}),` starts batch processing and can load a file. `,c.jsx(n.code,{children:`getSync()`}),` and `,c.jsx(n.code,{children:`getListSync()`}),` always read the cache. Interpolation returns a string without HTML encoding.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};