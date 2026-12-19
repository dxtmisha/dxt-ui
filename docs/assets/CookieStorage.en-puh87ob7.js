import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/CookieStorage - Cookie Storage`}),`
`,c.jsx(n.h1,{id:`cookiestorage-class`,children:`CookieStorage Class`}),`
`,c.jsx(n.p,{children:`A class for managing cookie storage with support for custom listeners. Provides a low-level interface for working with cookies in different environments (DOM, SSR) with automatic type parsing and secure data handling.`}),`
`,c.jsxs(n.p,{children:[`Includes tight integration with `,c.jsx(n.code,{children:`CookieBlock`}),` for access control and supports URL-encoded value decoding.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Storage`}),` — supports in-memory storage and external storage mechanisms through listeners`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Parsing`}),` — intelligently converts string values to appropriate data types`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Block Integration`}),` — respects global write blocking via `,c.jsx(n.code,{children:`CookieBlock`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Environment Awareness`}),` — automatically detects DOM environment and adapts behavior`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL Decoding`}),` — automatically decodes names and values when reading from DOM`]}),`
`]}),`
`,c.jsx(n.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Retrieves a cookie value by name with automatic type conversion. If the value doesn't exist and a default is provided, it will be set and stored.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the cookie name`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | (() => T)`}),` — default value or function returning the value`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — additional cookie options when saving the default value`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — the converted cookie value or default value`]}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Stores a cookie value with specified options and automatically updates both memory and DOM. If blocking is active via `,c.jsx(n.code,{children:`CookieBlock`}),`, the value is stored in memory only.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the cookie name`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T | (() => T)`}),` — the value or a function returning the value`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — additional cookie options`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T`}),` — the stored value`]}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[`Removes a cookie by setting an empty value and negative expiration. Equivalent to calling `,c.jsx(n.code,{children:`set(name, '', { age: -1 })`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — the cookie name`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(getListener?, getListenerRaw?, setListener?)`}),` — Initializes the storage with custom listeners for reading and writing data. The `,c.jsx(n.code,{children:`setListener`}),` takes 4 arguments: `,c.jsx(n.code,{children:`(key, value, cookie, options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset()`}),` — Resets the storage by clearing all in-memory items and removing listeners`]}),`
`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update()`}),` — Updates in-memory data by parsing values from `,c.jsx(n.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsxs(n.p,{children:[`When reading `,c.jsx(n.code,{children:`document.cookie`}),` or the SSR `,c.jsx(n.code,{children:`Cookie`}),` header, the parser keeps the first non-empty value for each decoded name.`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cookieoptions`,children:c.jsx(n.code,{children:`CookieOptions`})}),`
`,c.jsx(n.p,{children:`Configuration object for cookie parameters:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — lifetime in seconds (max-age attribute)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — SameSite policy (when `,c.jsx(n.code,{children:`'none'`}),`, `,c.jsx(n.code,{children:`Secure`}),` is added automatically per RFC 6265bis)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — cookie path (defaults to `,c.jsx(n.code,{children:`/`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`domain?: string`}),` — cookie domain`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secure?: boolean`}),` — if true, adds the Secure attribute (automatically enabled when `,c.jsx(n.code,{children:`sameSite: 'none'`}),` or `,c.jsx(n.code,{children:`partitioned: true`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`httpOnly?: boolean`}),` — if true, adds the HttpOnly attribute (only for server-side listeners)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`partitioned?: boolean`}),` — if true, adds the Partitioned attribute (CHIPS)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — additional directives for the cookie string`]}),`
`]}),`
`,c.jsx(n.h2,{id:`built-in-type-conversion`,children:`Built-in Type Conversion`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CookieStorage`}),` automatically converts string values when reading:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'undefined'`}),` → `,c.jsx(n.code,{children:`undefined`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'null'`}),` → `,c.jsx(n.code,{children:`null`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'true'`}),` → `,c.jsx(n.code,{children:`true`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'false'`}),` → `,c.jsx(n.code,{children:`false`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'123'`}),` → `,c.jsx(n.code,{children:`123`}),` (number)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'{"key":"value"}'`}),` → `,c.jsx(n.code,{children:`{key: 'value'}`}),` (JSON object)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Get with default value
const theme = CookieStorage.get<string>('theme', 'dark')

// Store value
CookieStorage.set('user', 'john', {
  age: 3600,
  sameSite: 'lax'
})

// Remove
CookieStorage.remove('user')
`})}),`
`,c.jsx(n.h3,{id:`initialize-with-external-storage`,children:`Initialize with External Storage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  (key) => myStorage.get(key),
  undefined,
  (key, value, cookie, options) => {
    // cookie is already formatted string like "key=value; max-age=..."
    myStorage.set(key, value, cookie, options)
  }
)
`})}),`
`,c.jsx(n.h3,{id:`initialize-for-ssr-raw`,children:`Initialize for SSR (Raw)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// For SSR, get all cookies as a raw string
CookieStorage.init(
  undefined,
  () => request.headers.cookie
)
`})}),`
`,c.jsx(n.h3,{id:`update-and-reset`,children:`Update and Reset`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Update in-memory data from document.cookie
// Useful when cookies were set externally
CookieStorage.update()

// Reset storage (clear listeners and in-memory data)
// Useful for testing or cleanup
CookieStorage.reset()
`})}),`
`,c.jsx(n.h3,{id:`complete-workflow`,children:`Complete Workflow`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Initialize with custom storage
CookieStorage.init(
  (key) => redis.get(key),
  undefined,
  (key, value, cookie, options) => redis.set(key, value, cookie, options)
)

// Set value with options
CookieStorage.set('user', 'john', {
  age: 3600,           // 1 hour
  sameSite: 'lax',     // SameSite policy
  path: '/',           // Path
  secure: true,        // HTTPS only
  httpOnly: true,      // XSS protection (for SSR)
  arguments: ['Priority=High'] // Additional directives
})

// Get with type conversion
const user = CookieStorage.get<string>('user')

// Update from external source
CookieStorage.update()

// Clean up
CookieStorage.remove('user')
CookieStorage.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};