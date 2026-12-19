import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementSafeScript - Generation of a safe script for hydration`}),`
`,l.jsx(n.h1,{id:`getelementsafescript`,children:l.jsx(n.code,{children:`getElementSafeScript`})}),`
`,l.jsxs(n.p,{children:[`Generates an injection-safe `,l.jsx(n.code,{children:`<script type="application/json">`}),` HTML element string engineered for SSR-to-client data hydration, state synchronization, and serialized payload embedding.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`HTML comment openers`}),` — Encodes `,l.jsx(n.code,{children:`<!--`}),` as `,l.jsx(n.code,{children:`\\u003c!--`}),` so a stored HTML fragment cannot absorb the page markup after the hydration script. Reading the JSON restores the original text.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`XSS & Script Termination Defense`}),` — Neutralizes HTML script breakout attacks by escaping all variations of closing `,l.jsx(n.code,{children:`<\/script>`}),` tags into `,l.jsx(n.code,{children:`<\\\\/script>`}),` (including mixed-case `,l.jsx(n.code,{children:`<\/Script>`}),`, trailing whitespace `,l.jsx(n.code,{children:`<\/script >`}),`, trailing slashes `,l.jsx(n.code,{children:`<\/script/>`}),`, and attribute variants `,l.jsx(n.code,{children:`<\/script attr="...">`}),`), ensuring the browser HTML parser cannot prematurely terminate the script element.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Robust Attribute Sanitization`}),` — Leverages `,l.jsx(n.code,{children:`encodeAttribute`}),` to comprehensively escape special characters (`,l.jsx(n.code,{children:`"`}),`, `,l.jsx(n.code,{children:`<`}),`, `,l.jsx(n.code,{children:`>`}),`, `,l.jsx(n.code,{children:`&`}),`, `,l.jsx(n.code,{children:`'`}),`) in the `,l.jsx(n.code,{children:`id`}),` attribute, preventing attribute breakout and tag injection vulnerabilities.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Fail-Safe JSON Serialization`}),` — Converts undefined, function, symbol, and null values safely into `,l.jsx(n.code,{children:`'null'`}),`, ensuring valid JSON output even for unsupported primitives.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Full Unicode & Multilingual Support`}),` — Transparently preserves Cyrillic, Vietnamese diacritics, CJK glyphs, and astral plane Unicode characters (multibyte emojis and surrogate pairs) without encoding corruption.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Seamless Pair Integration`}),` — Designed to pair symmetrically with `,l.jsx(n.code,{children:`getHydrationData`}),`, ensuring zero-loss deserialization round-trips for complex state structures.`]}),`
`]}),`
`,l.jsxs(n.li,{children:[`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Pure & Isomorphic`}),` — Executes cleanly with $O(n)$ string serialization performance and zero DOM dependencies across Node.js, Nitro, Bun, Cloudflare Workers, and browser runtimes.`]}),`
`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string | number`}),` — The unique DOM identifier for the script tag. Special HTML characters are safely encoded.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`data?: T`}),` — The data payload to serialize into JSON (`,l.jsx(n.code,{children:`<T = unknown>`}),`). If omitted or undefined, `,l.jsx(n.code,{children:`'null'`}),` is stored.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`string`}),` — Complete, safe HTML `,l.jsx(n.code,{children:`<script>`}),` tag string ready for SSR embedding.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getElementSafeScript, getHydrationData } from '@dxtmisha/functional-basic'

// 1. Basic SSR state hydration
const appState = {
theme: 'dark',
user: { id: 42, role: 'admin' },
counts: [10, 20, 30]
}
const htmlScript = getElementSafeScript('app-state', appState)
console.log(htmlScript)
// <script id="app-state" type="application/json">{"theme":"dark","user":{"id":42,"role":"admin"},"counts":[10,20,30]}<\/script>

// 2. XSS injection neutralization (closing script tag escaping)
const untrustedPayload = {
comment: '<\/script><script>alert("XSS")<\/script>'
}
console.log(getElementSafeScript('safe-comment', untrustedPayload))
// <script id="safe-comment" type="application/json">{"comment":"<\\/script><script>alert(\\"XSS\\")<\\/script>"}<\/script>

// 3. ID attribute escaping
console.log(getElementSafeScript('user" onfocus="alert(1)', { ok: true }))
// <script id="user&quot; onfocus=&quot;alert(1)" type="application/json">{"ok":true}<\/script>

// 4. Client-side hydration round-trip
document.body.innerHTML = getElementSafeScript('sync-data', { counter: 100 })
const restored = getHydrationData<{ counter: number }>('sync-data', { counter: 0 })
console.log(restored.counter) // 100
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};