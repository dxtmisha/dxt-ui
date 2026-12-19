import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Cookie - Cookie Management`}),`
`,c.jsx(n.h1,{id:`cookie-class`,children:`Cookie Class`}),`
`,c.jsxs(n.p,{children:[`A seamless wrapper for managing browser cookies. Automatically syncs between memory and the `,c.jsx(n.code,{children:`document.cookie`}),` DOM API, allowing reactive setting, retrieval, and deletion of cookies while ensuring consistent fallback values.`]}),`
`,c.jsxs(n.p,{children:[`Includes tight integration with `,c.jsx(n.code,{children:`CookieStorage`}),` for low-level management and respects global blocking via `,c.jsx(n.code,{children:`CookieBlock`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Memory Sync`}),` — maintains an in-memory record of cookies to prevent unnecessary DOM traversals`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment Aware`}),` — detects if running in a DOM environment. In SSR or testing, elegantly degrades to memory-only storage`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Blocking Control`}),` — integrates securely with `,c.jsx(n.code,{children:`CookieBlock`}),`. If cookie writing is globally disabled, the class respects this and suspends all DOM changes`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default/Fallback Logic`}),` — getting a value can lazily initialize it with a default if it doesn't already exist`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsxs(n.p,{children:[`A `,c.jsx(n.code,{children:`Cookie`}),` instance can be created to manage a specific cookie. If an instance with the same name already exists, it will be returned.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the cookie name to manage`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Reads the cookie value. If the value doesn't exist and a default is provided, it will be saved and returned. Supports functions for lazy default value computation.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: D`}),` — default value or function returning the value`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — cookie options (used when setting default value)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CookieGet<T, D>`}),` — the cookie value or the assigned default`]}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Stores or updates a cookie value with specified options. Supports functions for dynamic value computation. If blocking is active via `,c.jsx(n.code,{children:`CookieBlock`}),`, the value is stored in memory only.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | string | (() => T | string)`}),` — the value to store or a function returning the value`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — cookie options (lifetime, SameSite, additional arguments)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`remove(options?: CookieOptions)`}),` expires the cookie. It uses the options saved by the current instance by default. Passed options override the saved fields. After reloading, pass the original `,c.jsx(n.code,{children:`path`}),` and `,c.jsx(n.code,{children:`domain`}),` if they were set.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstance<T = unknown>(name: string): Cookie<T>`}),` — Returns an existing instance or creates a new one by name`]}),`
`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CookieStorage.update()`}),` — Updates data from `,c.jsx(n.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cookieoptions`,children:c.jsx(n.code,{children:`CookieOptions`})}),`
`,c.jsx(n.p,{children:`Configuration object for cookie parameters:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — lifetime in seconds (Max-Age attribute). Default: 7 days (604800 sec)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — SameSite policy. Default: `,c.jsx(n.code,{children:`'strict'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — cookie path (default `,c.jsx(n.code,{children:`'/'`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`domain?: string`}),` — cookie domain`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secure?: boolean`}),` — `,c.jsx(n.code,{children:`Secure`}),` attribute`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`httpOnly?: boolean`}),` — `,c.jsx(n.code,{children:`HttpOnly`}),` attribute`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`partitioned?: boolean`}),` — `,c.jsx(n.code,{children:`Partitioned`}),` attribute`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — additional directives appended to the cookie string`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Create instance to manage 'theme' cookie
const themeCookie = new Cookie('theme')

// Read with default value
const currentTheme = themeCookie.get('dark')

// Set value
themeCookie.set('light')

// Set with options
themeCookie.set('dark', {
  age: 60 * 60 * 24 * 30, // 30 days
  sameSite: 'lax'
})

// Remove
themeCookie.remove()
`})}),`
`,c.jsx(n.h3,{id:`using-getinstance`,children:`Using getInstance`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

// Get or create instance
const cookie = Cookie.getInstance<string>('user')

// All getInstance calls with the same name return the same instance
const sameCookie = Cookie.getInstance<string>('user')

console.log(cookie === sameCookie) // true
`})}),`
`,c.jsx(n.h3,{id:`cookieblock-integration`,children:`CookieBlock Integration`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cookie, CookieBlock } from '@dxtmisha/functional-basic'

// Block all write operations
CookieBlock.set(true)

const cookie = new Cookie('blocked')

// Value is saved in memory, but not in DOM
cookie.set('value')

// Unblock
CookieBlock.set(false)

// Now writes work normally
cookie.set('newValue')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};