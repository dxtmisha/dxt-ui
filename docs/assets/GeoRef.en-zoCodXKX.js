import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/GeoRef - Reactive Geographic Manager`}),`
`,c.jsx(t.h1,{id:`georef-class`,children:`GeoRef Class`}),`
`,c.jsxs(t.p,{children:[`Static reactive facade for the current geographic context. It caches a shallow ref to `,c.jsx(t.code,{children:`Geo.get()`}),` and computed projections through `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared refs`}),` — repeated getters reuse cached refs in the current context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Locale updates`}),` — `,c.jsx(t.code,{children:`set()`}),` replaces the geographic item and refreshes projections.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR context`}),` — cache ownership follows `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Country metadata and requested locale are distinct: `,c.jsx(t.code,{children:`en-VN`}),` has country language `,c.jsx(t.code,{children:`vi`}),` and location language `,c.jsx(t.code,{children:`en`}),`. `,c.jsx(t.code,{children:`getFirstDay()`}),` returns a weekday token such as `,c.jsx(t.code,{children:`Mo`}),` or `,c.jsx(t.code,{children:`Su`}),`, not a numeric code. `,c.jsx(t.code,{children:`setValueDefault()`}),` configures the fallback; an existing locale cookie can take precedence. Initialize request storage before SSR use and read refs within their owning request context.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`current-context`,children:`Current context`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get(): Ref<GeoItemFull>`}),` — Returns the cached geographic item ref.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getCountry(): ComputedRef<string>`}),` — Returns the country code.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLanguage(): ComputedRef<string>`}),` — Returns the country metadata language.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStandard(): ComputedRef<string>`}),` — Returns the standard locale code.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Returns the first-weekday token from country metadata.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Returns the current location locale.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Returns the country segment of the requested location.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Returns the language segment of the requested location.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`locale-configuration`,children:`Locale configuration`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`set(code: string): void`})}),`
`,c.jsx(t.p,{children:`Sets the current Geo locale with persistence enabled and replaces the reactive item.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Locale, country or language code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(t.h4,{id:`setvaluedefault`,children:c.jsx(t.code,{children:`setValueDefault`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(t.p,{children:`Sets the Geo fallback code or factory and refreshes the reactive item from Geo.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | (() => string | undefined)`}),` — Fallback locale code or factory.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};