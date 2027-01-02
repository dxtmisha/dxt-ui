import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/GeoTimezone - Time Zone Manager`}),`
`,c.jsx(t.h1,{id:`geotimezone-class`,children:`GeoTimezone Class`}),`
`,c.jsxs(t.p,{children:[`A dedicated class for managing, normalizing, and formatting time zone offsets within a geographic context or as a standalone value object. It stores the offset in minutes following `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),` semantics (negative for zones east of UTC, positive for zones west of UTC) and converts it to ISO 8601 compliant offset strings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standard Semantics`}),` — matches standard ECMAScript `,c.jsx(t.code,{children:`Date.prototype.getTimezoneOffset()`}),` rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Robust Normalization`}),` — automatically coerces inputs to finite integers, handling floating-point values, negative zero (`,c.jsx(t.code,{children:`-0`}),`), and non-finite fallbacks (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ISO 8601 Formatting`}),` — converts minute offsets into standard formatted strings (`,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`, `,c.jsx(t.code,{children:`'+00:00'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent API`}),` — method chaining support via `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Safe`}),` — completely isomorphic with zero reliance on browser-only globals.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoTimezone } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — Returns the current time zone offset in minutes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(timezone: number): this`}),` — Updates and normalizes the current time zone offset in minutes, returning the instance for chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFormat(configuredOnly?: boolean): string`}),` — Returns the current time zone offset formatted as an ISO 8601 string (e.g., `,c.jsx(t.code,{children:`'+03:00'`}),`, `,c.jsx(t.code,{children:`'-05:00'`}),`). With `,c.jsx(t.code,{children:`configuredOnly`}),` set to `,c.jsx(t.code,{children:`true`}),`, returns `,c.jsx(t.code,{children:`''`}),` when no offset was explicitly set.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};