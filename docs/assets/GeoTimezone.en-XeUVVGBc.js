import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/GeoTimezone - Time Zone Manager`}),`
`,c.jsx(n.h1,{id:`geotimezone-class`,children:`GeoTimezone Class`}),`
`,c.jsxs(n.p,{children:[`A dedicated class for managing, normalizing, and formatting time zone offsets within a geographic context or as a standalone value object. It stores the offset in minutes following `,c.jsx(n.code,{children:`Date.prototype.getTimezoneOffset()`}),` semantics (negative for zones east of UTC, positive for zones west of UTC) and converts it to ISO 8601 compliant offset strings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standard Semantics`}),` — matches standard ECMAScript `,c.jsx(n.code,{children:`Date.prototype.getTimezoneOffset()`}),` rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Robust Normalization`}),` — automatically coerces inputs to finite integers, handling floating-point values, negative zero (`,c.jsx(n.code,{children:`-0`}),`), and non-finite fallbacks (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ISO 8601 Formatting`}),` — converts minute offsets into standard formatted strings (`,c.jsx(n.code,{children:`'+03:00'`}),`, `,c.jsx(n.code,{children:`'-05:00'`}),`, `,c.jsx(n.code,{children:`'+00:00'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent API`}),` — method chaining support via `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Safe`}),` — completely isomorphic with zero reliance on browser-only globals.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoTimezone } from '@dxtmisha/functional-basic'

// Initialize with the system time zone offset
const tz = new GeoTimezone()
console.log(tz.get()) // e.g., -180 (for UTC+3)
console.log(tz.getFormat()) // '+03:00'

// Set a custom offset for UTC-5 (300 minutes west of UTC)
tz.set(300)
console.log(tz.getFormat()) // '-05:00'

// Supports fractional time zones such as UTC+5:30 (India)
tz.set(-330)
console.log(tz.getFormat()) // '+05:30'
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): number`}),` — Returns the current time zone offset in minutes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(timezone: number): this`}),` — Updates and normalizes the current time zone offset in minutes, returning the instance for chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFormat(configuredOnly?: boolean): string`}),` — Returns the current time zone offset formatted as an ISO 8601 string (e.g., `,c.jsx(n.code,{children:`'+03:00'`}),`, `,c.jsx(n.code,{children:`'-05:00'`}),`). With `,c.jsx(n.code,{children:`configuredOnly`}),` set to `,c.jsx(n.code,{children:`true`}),`, returns `,c.jsx(n.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};