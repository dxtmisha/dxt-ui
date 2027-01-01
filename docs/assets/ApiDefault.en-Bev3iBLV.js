import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiDefault - Default API Request Data`}),`
`,c.jsx(t.h1,{id:`apidefault-class`,children:`ApiDefault Class`}),`
`,c.jsxs(t.p,{children:[`A class for managing default data for API requests. It allows setting base parameters that should be included in every request, supporting both standard objects and `,c.jsx(t.code,{children:`FormData`}),`. This is useful for centrally defining common fields such as tokens, application IDs, or localization settings.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDefault`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for managing request defaults. In most cases, it is recommended to define these through the `,c.jsx(t.code,{children:`requestDefault`}),` parameter in the global `,c.jsx(t.code,{children:`Api`}),` configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Defaults`}),` — Define common parameters once for all API calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Support for Multiple Formats`}),` — Works seamlessly with both plain JavaScript objects and `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Merging`}),` — Merges defaults with request-specific data, prioritizing the actual request data if keys overlap.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — Supports a fluent interface for setting parameters.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Merges the stored default data into a provided request object or `,c.jsx(t.code,{children:`FormData`}),` instance. If the input is a plain object, it returns a new merged object. If the input is `,c.jsx(t.code,{children:`FormData`}),`, it adds missing keys directly to the instance.`]}),`
`,c.jsxs(t.p,{children:[`When the same `,c.jsx(t.code,{children:`FormData`}),` is sent again, its existing fields keep their values, including defaults added during the first preparation.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — The original request data (Object, FormData, or String).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ApiFetch['request']`}),` — The transformed request data.`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if any default data has been set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Record<string, unknown> | undefined`}),` — Returns the current default data object.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(request: ApiDefaultValue): this`}),` — Sets the default data for all future requests.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apidefaultvalue`,children:c.jsx(t.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(t.p,{children:`A plain object representing default parameters.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: any`}),` — Key-value pairs to be used as defaults.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};