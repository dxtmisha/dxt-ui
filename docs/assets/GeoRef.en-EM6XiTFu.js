import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/GeoRef - Reactive Geographic Manager`}),`
`,c.jsx(n.h1,{id:`georef-class`,children:`GeoRef Class`}),`
`,c.jsxs(n.p,{children:[`Static reactive facade for the current geographic context. It caches a shallow ref to `,c.jsx(n.code,{children:`Geo.get()`}),` and computed projections through `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shared refs`}),` — repeated getters reuse cached refs in the current context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Locale updates`}),` — `,c.jsx(n.code,{children:`set()`}),` replaces the geographic item and refreshes projections.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR context`}),` — cache ownership follows `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Country metadata and requested locale are distinct: `,c.jsx(n.code,{children:`en-VN`}),` has country language `,c.jsx(n.code,{children:`vi`}),` and location language `,c.jsx(n.code,{children:`en`}),`. `,c.jsx(n.code,{children:`getFirstDay()`}),` returns a weekday token such as `,c.jsx(n.code,{children:`Mo`}),` or `,c.jsx(n.code,{children:`Su`}),`, not a numeric code. `,c.jsx(n.code,{children:`setValueDefault()`}),` configures the fallback; an existing locale cookie can take precedence. Initialize request storage before SSR use and read refs within their owning request context.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoRef } from '@dxtmisha/functional'

const country = /*#__PURE__*/ GeoRef.getCountry()
const language = /*#__PURE__*/ GeoRef.getLocationLanguage()
GeoRef.set('en-VN')
country.value // 'VN'
language.value // 'en'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`current-context`,children:`Current context`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get(): Ref<GeoItemFull>`}),` — Returns the cached geographic item ref.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getCountry(): ComputedRef<string>`}),` — Returns the country code.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLanguage(): ComputedRef<string>`}),` — Returns the country metadata language.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStandard(): ComputedRef<string>`}),` — Returns the standard locale code.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstDay(): ComputedRef<string>`}),` — Returns the first-weekday token from country metadata.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Returns the current location locale.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationCountry(): ComputedRef<string>`}),` — Returns the country segment of the requested location.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLocationLanguage(): ComputedRef<string>`}),` — Returns the language segment of the requested location.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`locale-configuration`,children:`Locale configuration`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`set(code: string): void`})}),`
`,c.jsx(n.p,{children:`Sets the current Geo locale with persistence enabled and replaces the reactive item.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Locale, country or language code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.set('vi-VN')
`})}),`
`,c.jsx(n.h4,{id:`setvaluedefault`,children:c.jsx(n.code,{children:`setValueDefault`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): void`})}),`
`,c.jsx(n.p,{children:`Sets the Geo fallback code or factory and refreshes the reactive item from Geo.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | (() => string | undefined)`}),` — Fallback locale code or factory.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),` — No return value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`GeoRef.setValueDefault(() => 'vi-VN')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};