import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/GeoFlagRef - Reactive Country Flag Management`}),`
`,c.jsx(n.h1,{id:`geoflagref-class`,children:`GeoFlagRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive wrapper around `,c.jsx(n.code,{children:`GeoFlag`}),` for country and language metadata and flag icon identifiers. The internal base instance follows the supplied code ref or the current `,c.jsx(n.code,{children:`GeoRef`}),` location.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive code`}),` — saved computed results follow code changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit lookup`}),` — method code arguments override the constructor’s lookup code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Catalogs`}),` — filtered lists and national-language lists are available.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( code?: RefOrNormal<string | undefined> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getCode()`}),` returns a plain string snapshot. Other getters return computed refs. `,c.jsx(n.code,{children:`getFlag()`}),` returns an icon identifier such as `,c.jsx(n.code,{children:`f-vn`}),`, not an image URL. An omitted codes array requests the base catalog; an empty array returns an empty list. Catalog ordering and unknown-code handling are delegated to `,c.jsx(n.code,{children:`GeoFlag`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoFlagRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const code = /*#__PURE__*/ ref('vi-VN')
const flags = /*#__PURE__*/ new GeoFlagRef(code)
const icon = /*#__PURE__*/ flags.getFlag()
const countries = /*#__PURE__*/ flags.getList(ref(['VN', 'US']))
code.value = 'en-US'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`current-code`,children:`Current code`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Returns the current base code as a string.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`single-lookup`,children:`Single lookup`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`get(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Returns the country metadata for the explicit code or current base code.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.get(code)
`})}),`
`,c.jsx(n.h4,{id:`getflag`,children:c.jsx(n.code,{children:`getFlag`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getFlag(code?: RefOrNormal<string | undefined>): ComputedRef<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Returns the flag icon identifier for the explicit code or current base code.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<string | undefined>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getFlag(code)
`})}),`
`,c.jsx(n.h4,{id:`getlanguage`,children:c.jsx(n.code,{children:`getLanguage`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLanguage(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Returns language metadata for the explicit code or current base code.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Locale, country or language code; a ref is supported where declared.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Computed result; read it through .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getLanguage(code)
`})}),`
`,c.jsx(n.h3,{id:`catalogs`,children:`Catalogs`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getList(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Returns country flag items, optionally filtered by reactive codes.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Returns language flag items, optionally filtered by reactive codes.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNational(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Returns country names in national languages.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Returns language names in national languages.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};