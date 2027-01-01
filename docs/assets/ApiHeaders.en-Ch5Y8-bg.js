import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiHeaders - API Request Headers`}),`
`,c.jsx(t.h1,{id:`apiheaders-class`,children:`ApiHeaders Class`}),`
`,c.jsxs(t.p,{children:[`A class for managing and merging HTTP request headers. It handles default application-wide headers, custom headers for specific requests, and default `,c.jsx(t.code,{children:`Content-Type`}),` assignment.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHeaders`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for managing HTTP headers. In most cases, it is recommended to define global headers through the `,c.jsx(t.code,{children:`headers`}),` parameter in the global `,c.jsx(t.code,{children:`Api`}),` configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Headers`}),` — set global headers like `,c.jsx(t.code,{children:`Authorization`}),` or `,c.jsx(t.code,{children:`X-App-Version`}),` once.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Content-Type`}),` — automatically manages the `,c.jsx(t.code,{children:`Content-Type`}),` header (defaults to `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Merging`}),` — merges multiple header sources without mutating the original objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validation`}),` — ensures only valid objects are processed as headers.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Intersects default headers with custom ones and injects `,c.jsx(t.code,{children:`Content-Type`}),`. If the `,c.jsx(t.code,{children:`value`}),` parameter is `,c.jsx(t.code,{children:`null`}),`, headers are disabled.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Custom headers to merge with defaults.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | undefined | null`}),` — The `,c.jsx(t.code,{children:`Content-Type`}),` to set (defaults to `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — The merged headers object.`]}),`
`,c.jsx(t.h4,{id:`getbyrequest`,children:c.jsx(t.code,{children:`getByRequest`})}),`
`,c.jsxs(t.p,{children:[`A specialized version of `,c.jsx(t.code,{children:`get`}),` that adjusts headers based on the request type. For `,c.jsx(t.code,{children:`FormData`}),`, it removes `,c.jsx(t.code,{children:`Content-Type`}),` from the merged default and per-request headers so that `,c.jsx(t.code,{children:`fetch`}),` can generate the multipart boundary.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — The request payload (Object, FormData, or String).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Custom headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string | null`}),` — The desired `,c.jsx(t.code,{children:`Content-Type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — The processed headers object.`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(headers: ApiHeadersValue): this`}),` — Sets or updates the default headers object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apiheadersvalue`,children:c.jsx(t.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(t.p,{children:`A plain object representing HTTP headers.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: string`}),` — Key-value pairs where key is the header name and value is the header content.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};