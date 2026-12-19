import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getHydrationData - Retrieve hydration data from a script tag`}),`
`,l.jsx(n.h1,{id:`gethydrationdata`,children:l.jsx(n.code,{children:`getHydrationData`})}),`
`,l.jsxs(n.p,{children:[`Reads and parses JSON state embedded in a DOM `,l.jsx(n.code,{children:`<script type="application/json">`}),` element. The caller supplies the expected result type.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`SSR-Safe & Isomorphic`}),` — Guarded by `,l.jsx(n.code,{children:`isDomRuntime()`}),`, ensuring safe execution during Server-Side Rendering (Node.js, Nitro, Bun, Cloudflare Workers) by immediately returning `,l.jsx(n.code,{children:`defaultValue`}),` without touching undefined browser globals.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Strict DOM Tag Verification`}),` — Confirms that the target DOM element is genuinely a `,l.jsx(n.code,{children:`<script>`}),` tag (`,l.jsx(n.code,{children:`script.tagName === 'SCRIPT'`}),`), ignoring spoofed inputs or arbitrary DOM nodes with conflicting IDs.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Automatic Lifecycle DOM Cleanup`}),` — By default (`,l.jsx(n.code,{children:`remove = true`}),`), safely removes the `,l.jsx(n.code,{children:`<script>`}),` element from the DOM inside a `,l.jsx(n.code,{children:`finally`}),` block once read, freeing memory and eliminating stale state retention.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Centralized Error Dispatch`}),` — Any JSON parsing syntax errors or empty script content issues are intercepted and reported directly to `,l.jsx(n.code,{children:`ErrorCenter`}),` under `,l.jsx(n.code,{children:`group: 'hydration'`}),`, `,l.jsx(n.code,{children:`code: 'error'`}),`, avoiding uncaught runtime crashes.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Support for Numeric & String IDs`}),` — Accepts both `,l.jsx(n.code,{children:`string`}),` and `,l.jsx(n.code,{children:`number`}),` identifiers, maintaining symmetry with server-side generation via `,l.jsx(n.code,{children:`getElementSafeScript`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Fail-Safe Fallback Contract`}),` — Always returns a predictable value of type `,l.jsx(n.code,{children:`T`}),` (either the parsed payload or `,l.jsx(n.code,{children:`defaultValue`}),`), never returning unexpected `,l.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string | number`}),` — The unique ID attribute of the target `,l.jsx(n.code,{children:`<script>`}),` element in the DOM.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue: T`}),` — The fallback value returned when the script is missing, not a script tag, executed in SSR, or fails JSON parsing.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`remove: boolean = true`}),` — Whether to remove the `,l.jsx(n.code,{children:`<script>`}),` element from the DOM after reading.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`T`}),` — The deserialized state object, or `,l.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};