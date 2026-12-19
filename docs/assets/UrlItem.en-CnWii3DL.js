import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/UrlItem - URL Management`}),`
`,c.jsx(n.h1,{id:`urlitem-class`,children:`UrlItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`UrlItem`}),` class is an `,c.jsx(n.strong,{children:`Isomorphic Utility Class`}),` for parsing, managing, and updating URLs in both client-side (DOM) and server-side (SSR) environments. It encapsulates the standard `,c.jsx(n.code,{children:`URL`}),` object, providing clean read-only property getters and helper methods for query parameter manipulation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isomorphic Support`}),` — automatically resolves relative URLs based on the runtime context (window.location in the browser, localhost in server-side rendering).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request Isolation in SSR`}),` — provides a `,c.jsx(n.code,{children:`getInstance()`}),` method backed by `,c.jsx(n.code,{children:`ServerStorage`}),` to keep URL contexts isolated within each request thread.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query Parameter Helpers`}),` — provides clean, chainable methods to check, retrieve, set, or delete query parameters without manual search string formatting.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): string`}),` — Returns the full URL string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get protocol(): string`}),` — Returns the protocol including the trailing colon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get username(): string`}),` — Returns the username.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get password(): string`}),` — Returns the password.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get host(): string`}),` — Returns the host (hostname and port).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hostname(): string`}),` — Returns the hostname (excluding port).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get port(): string`}),` — Returns the port.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get pathname(): string`}),` — Returns the path name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Returns the query search string including the leading question mark.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get searchParams(): URLSearchParams`}),` — Returns the standard `,c.jsx(n.code,{children:`URLSearchParams`}),` object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hash(): string`}),` — Returns the hash string including the leading hash sign.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get origin(): string`}),` — Returns the origin of the URL (readonly).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParam(name: string): string | undefined`}),` — Returns the value of a query parameter, or `,c.jsx(n.code,{children:`undefined`}),` if not found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParams(): Record<string, unknown>`}),` — Returns all query parameters as an object with transformed types.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasParam(name: string): boolean`}),` — Checks if the specified query parameter exists.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(url?: string | URL | null): this`}),` — Updates the URL value (falls back safely to the runtime base URL if `,c.jsx(n.code,{children:`url`}),` is omitted or invalid).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Sets the value of a query parameter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Replaces all query parameters with the specified object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deleteParam(name: string): this`}),` — Deletes a query parameter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`URL parsing errors are reported through `,c.jsx(n.code,{children:`ErrorCenter`}),` as `,c.jsx(n.code,{children:`transformation/error`}),`. Diagnostics contain the operation, processing stage (`,c.jsx(n.code,{children:`input`}),` or `,c.jsx(n.code,{children:`fallback`}),`), and error name, without the source URL or exception message. If the runtime fallback URL is also invalid, `,c.jsx(n.code,{children:`set()`}),` uses `,c.jsx(n.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(n.h3,{id:`auxiliary`,children:`Auxiliary`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): UrlItem`}),` — Returns a request-isolated instance of UrlItem.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toString(): string`}),` — Converts the Url instance to its string representation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): string`}),` — Converts the Url instance to JSON string representation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ssr-architecture`,children:`SSR Architecture`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`UrlItem`}),` class provides request-isolated instance management via `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h3,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(n.p,{children:[`By calling `,c.jsx(n.code,{children:`UrlItem.getInstance()`}),`, the class retrieves or initializes an instance stored in `,c.jsx(n.code,{children:`ServerStorage`}),` under a unique key (`,c.jsx(n.code,{children:`__ui:url-item__`}),`). This architecture solves two major problems:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thread Safety in SSR`}),`: During server-side rendering, multiple server requests run concurrently. `,c.jsx(n.code,{children:`ServerStorage`}),` ensures that each request has its own isolated `,c.jsx(n.code,{children:`UrlItem`}),` configuration, preventing search query leakage between user sessions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Singleton Simplicity on Client`}),`: On the client side, it behaves as a true singleton, allowing components to read and update URL parameters globally.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};