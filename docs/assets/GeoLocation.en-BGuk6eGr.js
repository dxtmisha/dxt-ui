import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoLocation - Geographic Location Manager`}),`
`,c.jsx(n.h1,{id:`geolocation-class`,children:`GeoLocation Class`}),`
`,c.jsxs(n.p,{children:[`A dedicated class for managing, validating, and persisting the current geographic location code (e.g., `,c.jsx(n.code,{children:`'en-GB'`}),`, `,c.jsx(n.code,{children:`'ru-RU'`}),`) within `,c.jsx(n.code,{children:`Geo`}),` and standalone applications. It provides a robust, tiered fallback resolution hierarchy across cookies, local browser storage, DOM document attributes, and browser navigator properties, with full SSR compatibility and BCP-47 sanitization.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiered Resolution Hierarchy`}),` — resolves location code deterministically in order: Cookie -> DataStorage -> HTML `,c.jsx(n.code,{children:`lang`}),` attribute -> `,c.jsx(n.code,{children:`navigator.language`}),` / `,c.jsx(n.code,{children:`navigator.languages`}),` -> Default fallback provider -> `,c.jsx(n.code,{children:`'en-GB'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dual-Tier Persistence`}),` — optionally synchronizes location across both browser `,c.jsx(n.code,{children:`localStorage`}),` (via `,c.jsx(n.code,{children:`DataStorage`}),`) and cookies (via `,c.jsx(n.code,{children:`Cookie`}),`), ensuring cross-session and cross-request persistence.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`BCP-47 Sanitization`}),` — validates and trims external strings via `,c.jsx(n.code,{children:`sanitizeLocation`}),`, preserving original casing and `,c.jsx(n.code,{children:`-`}),` / `,c.jsx(n.code,{children:`_`}),` separators while discarding invalid or dangerous inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Raw Country & Language Extraction`}),` — provides `,c.jsx(n.code,{children:`getCountry()`}),` and `,c.jsx(n.code,{children:`getLanguage()`}),` to extract raw country and language codes directly from the current location string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Defaults`}),` — supports static string values or dynamic callback resolvers via `,c.jsx(n.code,{children:`setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Safe`}),` — guards all DOM interactions with `,c.jsx(n.code,{children:`isDomRuntime()`}),` and integrates with request-isolated `,c.jsx(n.code,{children:`ServerStorage`}),` for cookie access in server runtimes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoLocation } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Returns the current location code string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code?: string, save?: boolean): this`}),` — Updates the current location code and optionally persists it in storage and cookie, returning the instance for chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCountry(): string`}),` — Returns the raw country code extracted from the current location (`,c.jsx(n.code,{children:`toCountry(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Returns the raw language code extracted from the current location (`,c.jsx(n.code,{children:`toLanguage(location, true)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueDefault(code?: string | (() => string | undefined)): this`}),` — Sets the default value or resolver for the location code and re-evaluates current location.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};