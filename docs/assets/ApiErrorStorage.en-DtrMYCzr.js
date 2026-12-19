import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiErrorStorage - Error Management`}),`
`,c.jsx(n.h1,{id:`apierrorstorage-class`,children:`ApiErrorStorage Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiErrorStorage`}),` class is a `,c.jsx(n.strong,{children:`Manager for handling and identifying API error states`}),`. It provides a centralized storage for API error criteria, allowing the system to identify specific errors by matching the response status, error code from the JSON body, request method, and URL.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Storage`}),` — aggregate all known API error patterns in one place for consistent processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pattern Matching`}),` — identify errors by HTTP status, custom error codes, request methods, or URL patterns (including RegExp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Structured Transformation`}),` — transform raw network errors into structured application-level error items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Validation`}),` — support for custom validation functions for complex error identification scenarios.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Adds one or more error items or lists to the internal storage.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`identification`,children:`Identification`}),`
`,c.jsx(n.h4,{id:`find`,children:c.jsx(n.code,{children:`find`})}),`
`,c.jsx(n.p,{children:`Finds a matching error item in the storage by analyzing the response. It automatically attempts to extract the error code and message from the response body.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — The HTTP method used for the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — The Fetch API response object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorStorageItem>`}),` — The matched error item or a generated error item if no match is found.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Handle specific error
}
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string | RegExp`}),` — URL string or regular expression to match the request URL. Patterns with `,c.jsx(n.code,{children:`g`}),` or `,c.jsx(n.code,{children:`y`}),` start each check at position `,c.jsx(n.code,{children:`0`}),` and keep the original pattern's `,c.jsx(n.code,{children:`lastIndex`}),` intact.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — HTTP method required for the match.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string | number`}),` — Optional error code to match against the JSON body.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — Optional HTTP status code to match.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: (response: Response) => boolean`}),` — Optional custom validation function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string | ((response?: Response) => string)`}),` — Optional error message or message factory.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};