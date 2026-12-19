import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiDefault - Default API Request Data`}),`
`,c.jsx(n.h1,{id:`apidefault-class`,children:`ApiDefault Class`}),`
`,c.jsxs(n.p,{children:[`A class for managing default data for API requests. It allows setting base parameters that should be included in every request, supporting both standard objects and `,c.jsx(n.code,{children:`FormData`}),`. This is useful for centrally defining common fields such as tokens, application IDs, or localization settings.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDefault`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for managing request defaults. In most cases, it is recommended to define these through the `,c.jsx(n.code,{children:`requestDefault`}),` parameter in the global `,c.jsx(n.code,{children:`Api`}),` configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Defaults`}),` — Define common parameters once for all API calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Support for Multiple Formats`}),` — Works seamlessly with both plain JavaScript objects and `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Merging`}),` — Merges defaults with request-specific data, prioritizing the actual request data if keys overlap.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — Supports a fluent interface for setting parameters.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`request`,children:c.jsx(n.code,{children:`request`})}),`
`,c.jsxs(n.p,{children:[`Merges the stored default data into a provided request object or `,c.jsx(n.code,{children:`FormData`}),` instance. If the input is a plain object, it returns a new merged object. If the input is `,c.jsx(n.code,{children:`FormData`}),`, it adds missing keys directly to the instance.`]}),`
`,c.jsxs(n.p,{children:[`When the same `,c.jsx(n.code,{children:`FormData`}),` is sent again, its existing fields keep their values, including defaults added during the first preparation.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — The original request data (Object, FormData, or String).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ApiFetch['request']`}),` — The transformed request data.`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if any default data has been set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, unknown> | undefined`}),` — Returns the current default data object.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(request: ApiDefaultValue): this`}),` — Sets the default data for all future requests.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apidefaultvalue`,children:c.jsx(n.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(n.p,{children:`A plain object representing default parameters.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: any`}),` — Key-value pairs to be used as defaults.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};