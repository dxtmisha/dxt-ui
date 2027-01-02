import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CookieStorage - Cookie Storage`}),`
`,c.jsx(t.h1,{id:`cookiestorage-class`,children:`CookieStorage Class`}),`
`,c.jsx(t.p,{children:`A class for managing cookie storage with support for custom listeners. Provides a low-level interface for working with cookies in different environments (DOM, SSR) with automatic type parsing and secure data handling.`}),`
`,c.jsxs(t.p,{children:[`Includes tight integration with `,c.jsx(t.code,{children:`CookieBlock`}),` for access control and supports URL-encoded value decoding.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Storage`}),` — supports in-memory storage and external storage mechanisms through listeners`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Parsing`}),` — intelligently converts string values to appropriate data types`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Block Integration`}),` — respects global write blocking via `,c.jsx(t.code,{children:`CookieBlock`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Environment Awareness`}),` — automatically detects DOM environment and adapts behavior`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL Decoding`}),` — automatically decodes names and values when reading from DOM`]}),`
`]}),`
`,c.jsx(t.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Retrieves a cookie value by name with automatic type conversion. If the value doesn't exist and a default is provided, it will be set and stored.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the cookie name`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | (() => T)`}),` — default value or function returning the value`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — additional cookie options when saving the default value`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — the converted cookie value or default value`]}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Stores a cookie value with specified options and automatically updates both memory and DOM. If blocking is active via `,c.jsx(t.code,{children:`CookieBlock`}),`, the value is stored in memory only.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the cookie name`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T | (() => T)`}),` — the value or a function returning the value`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — additional cookie options`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T`}),` — the stored value`]}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Removes a cookie by setting an empty value and negative expiration. Equivalent to calling `,c.jsx(t.code,{children:`set(name, '', { age: -1 })`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — the cookie name`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener?, getListenerRaw?, setListener?)`}),` — Initializes the storage with custom listeners for reading and writing data. The `,c.jsx(t.code,{children:`setListener`}),` takes 4 arguments: `,c.jsx(t.code,{children:`(key, value, cookie, options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset()`}),` — Resets the storage by clearing all in-memory items and removing listeners`]}),`
`]}),`
`,c.jsx(t.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update()`}),` — Updates in-memory data by parsing values from `,c.jsx(t.code,{children:`document.cookie`})]}),`
`]}),`
`,c.jsxs(t.p,{children:[`When reading `,c.jsx(t.code,{children:`document.cookie`}),` or the SSR `,c.jsx(t.code,{children:`Cookie`}),` header, the parser keeps the first non-empty value for each decoded name.`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cookieoptions`,children:c.jsx(t.code,{children:`CookieOptions`})}),`
`,c.jsx(t.p,{children:`Configuration object for cookie parameters:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — lifetime in seconds (max-age attribute)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sameSite?: 'strict' | 'lax' | 'none'`}),` — SameSite policy (when `,c.jsx(t.code,{children:`'none'`}),`, `,c.jsx(t.code,{children:`Secure`}),` is added automatically per RFC 6265bis)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — cookie path (defaults to `,c.jsx(t.code,{children:`/`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`domain?: string`}),` — cookie domain`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secure?: boolean`}),` — if true, adds the Secure attribute (automatically enabled when `,c.jsx(t.code,{children:`sameSite: 'none'`}),` or `,c.jsx(t.code,{children:`partitioned: true`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`httpOnly?: boolean`}),` — if true, adds the HttpOnly attribute (only for server-side listeners)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`partitioned?: boolean`}),` — if true, adds the Partitioned attribute (CHIPS)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arguments?: string[] | Record<string, unknown>`}),` — additional directives for the cookie string`]}),`
`]}),`
`,c.jsx(t.h2,{id:`built-in-type-conversion`,children:`Built-in Type Conversion`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CookieStorage`}),` automatically converts string values when reading:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'undefined'`}),` → `,c.jsx(t.code,{children:`undefined`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'null'`}),` → `,c.jsx(t.code,{children:`null`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'true'`}),` → `,c.jsx(t.code,{children:`true`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'false'`}),` → `,c.jsx(t.code,{children:`false`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'123'`}),` → `,c.jsx(t.code,{children:`123`}),` (number)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'{"key":"value"}'`}),` → `,c.jsx(t.code,{children:`{key: 'value'}`}),` (JSON object)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Get with default value
const theme = CookieStorage.get<string, string>('theme', 'dark')

// Store value
CookieStorage.set('user', 'john', {
  age: 3600,
  sameSite: 'lax'
})

// Remove
CookieStorage.remove('user')
`})}),`
`,c.jsx(t.h3,{id:`initialize-with-external-storage`,children:`Initialize with External Storage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

CookieStorage.init(
  (key) => myStorage.get(key),
  undefined,
  (key, value, cookie, options) => {
    // cookie is already formatted string like "key=value; max-age=..."
    myStorage.set(key, value, cookie, options)
  }
)
`})}),`
`,c.jsx(t.h3,{id:`initialize-for-ssr-raw`,children:`Initialize for SSR (Raw)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// For SSR, get all cookies as a raw string
CookieStorage.init(
  undefined,
  () => request.headers.cookie
)
`})}),`
`,c.jsx(t.h3,{id:`update-and-reset`,children:`Update and Reset`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

// Update in-memory data from document.cookie
// Useful when cookies were set externally
CookieStorage.update()

// Reset storage (clear listeners and in-memory data)
// Useful for testing or cleanup
CookieStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`complete-workflow`,children:`Complete Workflow`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieStorage } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};