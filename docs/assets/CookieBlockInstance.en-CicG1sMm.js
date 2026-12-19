import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/CookieBlockInstance - Cookie Access Status Instance`}),`
`,c.jsx(n.h1,{id:`cookieblockinstance-class`,children:`CookieBlockInstance Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CookieBlockInstance`}),` class is responsible for managing the cookie access status at the instance level. It provides a localized state for blocking or allowing cookie operations, which is essential for request isolation in Server-Side Rendering (SSR) or when multiple independent contexts are required.`]}),`
`,c.jsxs(n.p,{children:[`Includes tight integration with `,c.jsx(n.code,{children:`DataStorage`}),` for reliable state persistence.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance-Based`}),` — allows creating separate instances with their own block status`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DataStorage Integration`}),` — automatically persists the block status using the `,c.jsx(n.code,{children:`DataStorage`}),` class`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Compatible`}),` — designed to work seamlessly in server-side environments by leveraging the singleton-per-request pattern when wrapped by `,c.jsx(n.code,{children:`CookieBlock`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Updates the cookie access status. When set to `,c.jsx(n.code,{children:`true`}),`, blocks all cookie write operations within this instance's context.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — the new status to set (defaults to `,c.jsx(n.code,{children:`true`}),`)`]}),`
`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Returns the current cookie access status. `,c.jsx(n.code,{children:`true`}),` if cookies are blocked, `,c.jsx(n.code,{children:`false`}),` otherwise`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`using-via-cookieblock`,children:`Using via CookieBlock`}),`
`,c.jsxs(n.p,{children:[`While `,c.jsx(n.code,{children:`CookieBlockInstance`}),` can be used directly, it is typically accessed through the static `,c.jsx(n.code,{children:`CookieBlock`}),` wrapper:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// CookieBlock automatically creates an isolated instance for each request
CookieBlock.set(true)

// Status is accessible through static methods
if (CookieBlock.get()) {
  console.log('Cookies are blocked in the current context')
}
`})}),`
`,c.jsx(n.h3,{id:`synchronization-across-instances`,children:`Synchronization Across Instances`}),`
`,c.jsxs(n.p,{children:[`All `,c.jsx(n.code,{children:`CookieBlockInstance`}),` instances within the same client environment share the underlying `,c.jsx(n.code,{children:`DataStorage`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlockInstance } from '@dxtmisha/functional-basic'

const block1 = new CookieBlockInstance()
const block2 = new CookieBlockInstance()

block1.set(true)

console.log(block1.get()) // true
console.log(block2.get()) // true (synchronized via DataStorage)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};