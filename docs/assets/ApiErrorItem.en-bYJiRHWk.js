import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiErrorItem - Error Instance`}),`
`,c.jsx(n.h1,{id:`apierroritem-class`,children:`ApiErrorItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiErrorItem`}),` class is a `,c.jsx(n.strong,{children:`data wrapper for API error responses`}),`. It encapsulates the request context (method, response) and the identified error criteria from the storage, providing a unified interface for extracting error details.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Encapsulation`}),` — stores the complete context of an API failure, including the raw Fetch `,c.jsx(n.code,{children:`Response`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Extraction`}),` — provides consistent access to error codes and messages regardless of whether they came from the response body or pre-defined storage criteria.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Messaging`}),` — resolves error messages using static strings or dynamic factory functions based on the response.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMethod(): ApiMethodItem`}),` — Returns the HTTP method used for the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): Response`}),` — Returns the raw Fetch response object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Returns the identified error criteria from storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number`}),` — Returns the HTTP status code.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`data-extraction`,children:`Data Extraction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | number | undefined`}),` — Retrieves the error code from the storage criteria.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Resolves the error message (checks storage criteria or falls back to response defaults).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`architecture`,children:`Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiErrorItem`}),` is typically created by the `,c.jsx(n.code,{children:`ApiError.getItem()`}),` factory. It serves as the final product of the error analysis phase, ready to be consumed by UI components or logging services.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};