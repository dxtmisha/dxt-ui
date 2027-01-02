import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoLocation - Geographic Location Manager`}),`
`,c.jsx(t.h1,{id:`geolocation-class`,children:`GeoLocation Class`}),`
`,c.jsxs(t.p,{children:[`A dedicated class for managing, validating, and persisting the current geographic location code (e.g., `,c.jsx(t.code,{children:`'en-GB'`}),`, `,c.jsx(t.code,{children:`'ru-RU'`}),`) within `,c.jsx(t.code,{children:`Geo`}),` and standalone applications. It provides a robust, tiered fallback resolution hierarchy across cookies, local browser storage, DOM document attributes, and browser navigator properties, with full SSR compatibility and BCP-47 sanitization.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiered Resolution Hierarchy`}),` — resolves location code deterministically in order: Cookie -> DataStorage -> HTML `,c.jsx(t.code,{children:`lang`}),` attribute -> `,c.jsx(t.code,{children:`navigator.language`}),` / `,c.jsx(t.code,{children:`navigator.languages`}),` -> Default fallback provider -> `,c.jsx(t.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dual-Tier Persistence`}),` — optionally synchronizes location across both browser `,c.jsx(t.code,{children:`localStorage`}),` (via `,c.jsx(t.code,{children:`DataStorage`}),`) and cookies (via `,c.jsx(t.code,{children:`Cookie`}),`), ensuring cross-session and cross-request persistence.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`BCP-47 Sanitization`}),` — validates and trims external strings via `,c.jsx(t.code,{children:`sanitizeLocation`}),`, preserving original casing and `,c.jsx(t.code,{children:`-`}),` / `,c.jsx(t.code,{children:`_`}),` separators while discarding invalid or dangerous inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Raw Country & Language Extraction`}),` — provides `,c.jsx(t.code,{children:`getCountry()`}),` and `,c.jsx(t.code,{children:`getLanguage()`}),` to extract raw country and language codes directly from the current location string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Defaults`}),` — supports static string values or dynamic callback resolvers via `,c.jsx(t.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Safe`}),` — guards all DOM interactions with `,c.jsx(t.code,{children:`isDomRuntime()`}),` and integrates with request-isolated `,c.jsx(t.code,{children:`ServerStorage`}),` for cookie access in server runtimes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

// Initialize location instance with automatic resolution
const location = new GeoLocation()
console.log(location.get()) // e.g., 'en-GB' or resolved from Cookie/DOM

// Update current location with storage persistence
location.set('ru-BY_BY', true)
console.log(location.get())         // 'ru-BY_BY'
console.log(location.getLanguage()) // 'ru'
console.log(location.getCountry())  // 'BY_BY'

// Provide a dynamic fallback resolver
location.setValueDefault(() => 'vi-VN')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Returns the current location code string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code?: string, save?: boolean): this`}),` — Updates the current location code and optionally persists it in storage and cookie, returning the instance for chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCountry(): string`}),` — Returns the raw country code extracted from the current location (`,c.jsx(t.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Returns the raw language code extracted from the current location (`,c.jsx(t.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Sets the default value or resolver for the location code and re-evaluates current location.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};