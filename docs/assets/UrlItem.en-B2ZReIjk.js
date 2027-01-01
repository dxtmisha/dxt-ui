import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/UrlItem - URL Management`}),`
`,c.jsx(t.h1,{id:`urlitem-class`,children:`UrlItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`UrlItem`}),` class is an `,c.jsx(t.strong,{children:`Isomorphic Utility Class`}),` for parsing, managing, and updating URLs in both client-side (DOM) and server-side (SSR) environments. It encapsulates the standard `,c.jsx(t.code,{children:`URL`}),` object, providing clean read-only property getters and helper methods for query parameter manipulation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isomorphic Support`}),` — automatically resolves relative URLs based on the runtime context (window.location in the browser, localhost in server-side rendering).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Request Isolation in SSR`}),` — provides a `,c.jsx(t.code,{children:`getInstance()`}),` method backed by `,c.jsx(t.code,{children:`ServerStorage`}),` to keep URL contexts isolated within each request thread.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query Parameter Helpers`}),` — provides clean, chainable methods to check, retrieve, set, or delete query parameters without manual search string formatting.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): string`}),` — Returns the full URL string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get protocol(): string`}),` — Returns the protocol including the trailing colon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get username(): string`}),` — Returns the username.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get password(): string`}),` — Returns the password.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get host(): string`}),` — Returns the host (hostname and port).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hostname(): string`}),` — Returns the hostname (excluding port).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get port(): string`}),` — Returns the port.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get pathname(): string`}),` — Returns the path name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Returns the query search string including the leading question mark.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get searchParams(): URLSearchParams`}),` — Returns the standard `,c.jsx(t.code,{children:`URLSearchParams`}),` object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hash(): string`}),` — Returns the hash string including the leading hash sign.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get origin(): string`}),` — Returns the origin of the URL (readonly).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParam(name: string): string | undefined`}),` — Returns the value of a query parameter, or `,c.jsx(t.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParams(): Record<string, unknown>`}),` — Returns all query parameters as an object with transformed types.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasParam(name: string): boolean`}),` — Checks if the specified query parameter exists.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(url?: string | URL | null): this`}),` — Updates the URL value (falls back safely to the runtime base URL if `,c.jsx(t.code,{children:`url`}),` is omitted or invalid).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Sets the value of a query parameter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Replaces all query parameters with the specified object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deleteParam(name: string): this`}),` — Deletes a query parameter.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`URL parsing errors are reported through `,c.jsx(t.code,{children:`ErrorCenter`}),` as `,c.jsx(t.code,{children:`transformation/error`}),`. Diagnostics contain the operation, processing stage (`,c.jsx(t.code,{children:`input`}),` or `,c.jsx(t.code,{children:`fallback`}),`), and error name, without the source URL or exception message. If the runtime fallback URL is also invalid, `,c.jsx(t.code,{children:`set()`}),` uses `,c.jsx(t.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(t.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): UrlItem`}),` — Returns a request-isolated instance of UrlItem.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Converts the Url instance to its string representation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): string`}),` — Converts the Url instance to JSON string representation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ssr-architecture`,children:`SSR Architecture`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`UrlItem`}),` class provides request-isolated instance management via `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(t.p,{children:[`By calling `,c.jsx(t.code,{children:`UrlItem.getInstance()`}),`, the class retrieves or initializes an instance stored in `,c.jsx(t.code,{children:`ServerStorage`}),` under a unique key (`,c.jsx(t.code,{children:`__ui:url-item__`}),`). This architecture solves two major problems:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thread Safety in SSR`}),`: During server-side rendering, multiple server requests run concurrently. `,c.jsx(t.code,{children:`ServerStorage`}),` ensures that each request has its own isolated `,c.jsx(t.code,{children:`UrlItem`}),` configuration, preventing search query leakage between user sessions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Singleton Simplicity on Client`}),`: On the client side, it behaves as a true singleton, allowing components to read and update URL parameters globally.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};