import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoList - Global Geographic Country List`}),`
`,c.jsx(n.h1,{id:`geolist-class`,children:`GeoList Class`}),`
`,c.jsxs(n.p,{children:[`A static utility class for managing and querying the global repository of country items and locale configurations. It maintains an absolute deep copy of the `,c.jsx(n.code,{children:`@dxtmisha/media`}),` geographical database shared across SSR requests, preventing prototype/object mutations and providing high-performance query methods.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Absolute Deep Copy`}),` — creates a fully isolated deep clone via `,c.jsx(n.code,{children:`copyObject(geo)`}),` on first access, protecting the underlying media dataset from mutations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shared Static Store`}),` — shared across requests in SSR and across all `,c.jsx(n.code,{children:`GeoInstance`}),` instances for optimal memory efficiency.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fast Lookups`}),` — optimized search helpers for country codes (`,c.jsx(n.code,{children:`getByCountry`}),`), language codes (`,c.jsx(n.code,{children:`getByLanguage`}),`), and full locale tags (`,c.jsx(n.code,{children:`getByCodeFull`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Extensibility`}),` — allows registering custom countries or overriding existing properties with automatic unit deep merging via `,c.jsx(n.code,{children:`add()`}),` and `,c.jsx(n.code,{children:`addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment Reset`}),` — provides a `,c.jsx(n.code,{children:`reset()`}),` method to clear cached modifications during test runs or environment swaps.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoList } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): GeoItem[]`}),` — Returns the global list of countries, creating an absolute deep copy on first access.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCodeFull(code?: string): GeoItem | undefined`}),` — Finds country data by a combined locale tag (e.g., `,c.jsx(n.code,{children:`'en-US'`}),` or `,c.jsx(n.code,{children:`'RU-ru'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCountry(country?: string): GeoItem | undefined`}),` — Finds country data by primary ISO 3166-1 country code or alternative aliases.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByLanguage(language?: string): GeoItem | undefined`}),` — Finds country data by primary ISO 639-1 language code or alternative aliases.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(country: string, item?: Partial<GeoItem>): GeoItem`}),` — Adds or merges country data in the global list, returning the resulting item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(list?: Record<string, Partial<GeoItem>>): void`}),` — Adds or merges multiple country definitions into the list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Clears the cached list, resetting it to initial state on the next access.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};