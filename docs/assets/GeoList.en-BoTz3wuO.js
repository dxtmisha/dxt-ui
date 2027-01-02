import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoList - Global Geographic Country List`}),`
`,c.jsx(t.h1,{id:`geolist-class`,children:`GeoList Class`}),`
`,c.jsxs(t.p,{children:[`A static utility class for managing and querying the global repository of country items and locale configurations. It maintains an absolute deep copy of the `,c.jsx(t.code,{children:`@dxtmisha/media`}),` geographical database shared across SSR requests, preventing prototype/object mutations and providing high-performance query methods.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Absolute Deep Copy`}),` — creates a fully isolated deep clone via `,c.jsx(t.code,{children:`copyObject(geo)`}),` on first access, protecting the underlying media dataset from mutations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared Static Store`}),` — shared across requests in SSR and across all `,c.jsx(t.code,{children:`GeoInstance`}),` instances for optimal memory efficiency.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fast Lookups`}),` — optimized search helpers for country codes (`,c.jsx(t.code,{children:`getByCountry`}),`), language codes (`,c.jsx(t.code,{children:`getByLanguage`}),`), and full locale tags (`,c.jsx(t.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Extensibility`}),` — allows registering custom countries or overriding existing properties with automatic unit deep merging via `,c.jsx(t.code,{children:`add()`}),` and `,c.jsx(t.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Environment Reset`}),` — provides a `,c.jsx(t.code,{children:`reset()`}),` method to clear cached modifications during test runs or environment swaps.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

// Retrieve the global list of countries
const countries = GeoList.get()

// Find country by primary code or alternative
const us = GeoList.getByCountry('US')
const uk = GeoList.getByCountry('UK') // returns GB

// Find country by language
const french = GeoList.getByLanguage('fr')

// Add or override a country definition globally
GeoList.add('VN', {
  phoneCode: '84',
  firstDay: 'Mo'
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): GeoItem[]`}),` — Returns the global list of countries, creating an absolute deep copy on first access.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Finds country data by a combined locale tag (e.g., `,c.jsx(t.code,{children:`'en-US'`}),` or `,c.jsx(t.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Finds country data by primary ISO 3166-1 country code or alternative aliases.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Finds country data by primary ISO 639-1 language code or alternative aliases.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Adds or merges country data in the global list, returning the resulting item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Adds or merges multiple country definitions into the list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Clears the cached list, resetting it to initial state on the next access.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};