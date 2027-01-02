import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CookieBlockInstance - Cookie Access Status Instance`}),`
`,c.jsx(t.h1,{id:`cookieblockinstance-class`,children:`CookieBlockInstance Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CookieBlockInstance`}),` class is responsible for managing the cookie access status at the instance level. It provides a localized state for blocking or allowing cookie operations, which is essential for request isolation in Server-Side Rendering (SSR) or when multiple independent contexts are required.`]}),`
`,c.jsxs(t.p,{children:[`Includes tight integration with `,c.jsx(t.code,{children:`DataStorage`}),` for reliable state persistence.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance-Based`}),` — allows creating separate instances with their own block status`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DataStorage Integration`}),` — automatically persists the block status using the `,c.jsx(t.code,{children:`DataStorage`}),` class`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Compatible`}),` — designed to work seamlessly in server-side environments by leveraging the singleton-per-request pattern when wrapped by `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Updates the cookie access status. When set to `,c.jsx(t.code,{children:`true`}),`, blocks all cookie write operations within this instance's context.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: boolean = true`}),` — the new status to set (defaults to `,c.jsx(t.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): boolean`}),` — Returns the current cookie access status. `,c.jsx(t.code,{children:`true`}),` if cookies are blocked, `,c.jsx(t.code,{children:`false`}),` otherwise`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const cookieBlock = new CookieBlockInstance()

// Get the current status
console.log(cookieBlock.get()) // false (default)

// Set status to blocked (defaults to true)
cookieBlock.set()

console.log(cookieBlock.get()) // true

// Unblock
cookieBlock.set(false)

console.log(cookieBlock.get()) // false
`})}),`
`,c.jsx(t.h3,{id:`using-via-cookieblock`,children:`Using via CookieBlock`}),`
`,c.jsxs(t.p,{children:[`While `,c.jsx(t.code,{children:`CookieBlockInstance`}),` can be used directly, it is typically accessed through the static `,c.jsx(t.code,{children:`CookieBlock`}),` wrapper:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock automatically creates an isolated instance for each request
CookieBlock.set(true)

// Status is accessible through static methods
if (CookieBlock.get()) {
  console.log('Cookies are blocked in the current context')
}
`})}),`
`,c.jsx(t.h3,{id:`synchronization-across-instances`,children:`Synchronization Across Instances`}),`
`,c.jsxs(t.p,{children:[`All `,c.jsx(t.code,{children:`CookieBlockInstance`}),` instances within the same client environment share the underlying `,c.jsx(t.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (synchronized via DataStorage)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};