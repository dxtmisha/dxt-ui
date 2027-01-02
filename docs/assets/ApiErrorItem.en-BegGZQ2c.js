import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiErrorItem - Error Instance`}),`
`,c.jsx(t.h1,{id:`apierroritem-class`,children:`ApiErrorItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiErrorItem`}),` class is a `,c.jsx(t.strong,{children:`data wrapper for API error responses`}),`. It encapsulates the request context (method, response) and the identified error criteria from the storage, providing a unified interface for extracting error details.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Encapsulation`}),` — stores the complete context of an API failure, including the raw Fetch `,c.jsx(t.code,{children:`Response`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Extraction`}),` — provides consistent access to error codes and messages regardless of whether they came from the response body or pre-defined storage criteria.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Messaging`}),` — resolves error messages using static strings or dynamic factory functions based on the response.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMethod(): ApiMethodItem`}),` — Returns the HTTP method used for the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): Response`}),` — Returns the raw Fetch response object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Returns the identified error criteria from storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number`}),` — Returns the HTTP status code.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`data-extraction`,children:`Data Extraction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | number | undefined`}),` — Retrieves the error code from the storage criteria.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Resolves the error message (checks storage criteria or falls back to response defaults).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiErrorItem`}),` is typically created by the `,c.jsx(t.code,{children:`ApiError.getItem()`}),` factory. It serves as the final product of the error analysis phase, ready to be consumed by UI components or logging services.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};