import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiHeaders - API Request Headers`}),`
`,c.jsx(n.h1,{id:`apiheaders-class`,children:`ApiHeaders Class`}),`
`,c.jsxs(n.p,{children:[`A class for managing and merging HTTP request headers. It handles default application-wide headers, custom headers for specific requests, and default `,c.jsx(n.code,{children:`Content-Type`}),` assignment.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHeaders`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for managing HTTP headers. In most cases, it is recommended to define global headers through the `,c.jsx(n.code,{children:`headers`}),` parameter in the global `,c.jsx(n.code,{children:`Api`}),` configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Headers`}),` — set global headers like `,c.jsx(n.code,{children:`Authorization`}),` or `,c.jsx(n.code,{children:`X-App-Version`}),` once.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Content-Type`}),` — automatically manages the `,c.jsx(n.code,{children:`Content-Type`}),` header (defaults to `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Merging`}),` — merges multiple header sources without mutating the original objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validation`}),` — ensures only valid objects are processed as headers.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Intersects default headers with custom ones and injects `,c.jsx(n.code,{children:`Content-Type`}),`. If the `,c.jsx(n.code,{children:`value`}),` parameter is `,c.jsx(n.code,{children:`null`}),`, headers are disabled.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Custom headers to merge with defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | undefined | null`}),` — The `,c.jsx(n.code,{children:`Content-Type`}),` to set (defaults to `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — The merged headers object.`]}),`
`,c.jsx(n.h4,{id:`getbyrequest`,children:c.jsx(n.code,{children:`getByRequest`})}),`
`,c.jsxs(n.p,{children:[`A specialized version of `,c.jsx(n.code,{children:`get`}),` that adjusts headers based on the request type. For `,c.jsx(n.code,{children:`FormData`}),`, it removes `,c.jsx(n.code,{children:`Content-Type`}),` from the merged default and per-request headers so that `,c.jsx(n.code,{children:`fetch`}),` can generate the multipart boundary.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — The request payload (Object, FormData, or String).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Custom headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string | null`}),` — The desired `,c.jsx(n.code,{children:`Content-Type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — The processed headers object.`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(headers: ApiHeadersValue): this`}),` — Sets or updates the default headers object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apiheadersvalue`,children:c.jsx(n.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(n.p,{children:`A plain object representing HTTP headers.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: string`}),` — Key-value pairs where key is the header name and value is the header content.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};