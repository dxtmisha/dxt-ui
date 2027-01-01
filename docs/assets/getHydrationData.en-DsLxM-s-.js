import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getHydrationData - Retrieve hydration data from a script tag`}),`
`,l.jsx(t.h1,{id:`gethydrationdata`,children:l.jsx(t.code,{children:`getHydrationData`})}),`
`,l.jsxs(t.p,{children:[`Reads and parses JSON state embedded in a DOM `,l.jsx(t.code,{children:`<script type="application/json">`}),` element. The caller supplies the expected result type.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`SSR-Safe & Isomorphic`}),` — Guarded by `,l.jsx(t.code,{children:`isDomRuntime()`}),`, ensuring safe execution during Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers) by immediately returning `,l.jsx(t.code,{children:`defaultValue`}),` without touching undefined browser globals.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Strict DOM Tag Verification`}),` — Confirms that the target DOM element is genuinely a `,l.jsx(t.code,{children:`<script>`}),` tag (`,l.jsx(t.code,{children:`script.tagName === 'SCRIPT'`}),`), ignoring spoofed inputs or arbitrary DOM nodes with conflicting IDs.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Automatic Lifecycle DOM Cleanup`}),` — By default (`,l.jsx(t.code,{children:`remove = true`}),`), safely removes the `,l.jsx(t.code,{children:`<script>`}),` element from the DOM inside a `,l.jsx(t.code,{children:`finally`}),` block once read, freeing memory and eliminating stale state retention.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Centralized Error Dispatch`}),` — Any JSON parsing syntax errors or empty script content issues are intercepted and reported directly to `,l.jsx(t.code,{children:`ErrorCenter`}),` under `,l.jsx(t.code,{children:`group: 'hydration'`}),`, `,l.jsx(t.code,{children:`code: 'error'`}),`, avoiding uncaught runtime crashes.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Support for Numeric & String IDs`}),` — Accepts both `,l.jsx(t.code,{children:`string`}),` and `,l.jsx(t.code,{children:`number`}),` identifiers, maintaining symmetry with server-side generation via `,l.jsx(t.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Fail-Safe Fallback Contract`}),` — Always returns a predictable value of type `,l.jsx(t.code,{children:`T`}),` (either the parsed payload or `,l.jsx(t.code,{children:`defaultValue`}),`), never returning unexpected `,l.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string | number`}),` — The unique ID attribute of the target `,l.jsx(t.code,{children:`<script>`}),` element in the DOM.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue: T`}),` — The fallback value returned when the script is missing, not a script tag, executed in SSR, or fails JSON parsing.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`remove: boolean = true`}),` — Whether to remove the `,l.jsx(t.code,{children:`<script>`}),` element from the DOM after reading.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`T`}),` — The deserialized state object, or `,l.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getHydrationData, getElementSafeScript } from '@dxtmisha/functional-basic'

// 1. Basic client-side hydration
// Suppose the server embedded:
// <script id="app-config" type="application/json">{"theme":"dark","version":2}<\/script>

interface AppConfig {
theme: string
version: number
}

const config = getHydrationData<AppConfig>('app-config', {
theme: 'light',
version: 1
})
console.log(config.theme) // 'dark'
// The <script id="app-config"> element is now removed from the DOM

// 2. Preserving the script tag in the DOM
const preserved = getHydrationData('static-data', { active: false }, false)
console.log(preserved)
// The <script id="static-data"> remains in the DOM because remove = false

// 3. Fallback on missing or invalid script tag
const fallback = getHydrationData('missing-id', { status: 'idle' })
console.log(fallback) // { status: 'idle' }

// 4. Safe round-trip with getElementSafeScript
document.body.innerHTML = getElementSafeScript('sync-token', { token: 'xyz123' })
const credentials = getHydrationData('sync-token', { token: '' })
console.log(credentials.token) // 'xyz123'
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};