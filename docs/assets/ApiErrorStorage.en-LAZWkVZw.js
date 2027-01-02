import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiErrorStorage - Error Management`}),`
`,c.jsx(t.h1,{id:`apierrorstorage-class`,children:`ApiErrorStorage Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiErrorStorage`}),` class is a `,c.jsx(t.strong,{children:`Manager for handling and identifying API error states`}),`. It provides a centralized storage for API error criteria, allowing the system to identify specific errors by matching the response status, error code from the JSON body, request method, and URL.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Storage`}),` — aggregate all known API error patterns in one place for consistent processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pattern Matching`}),` — identify errors by HTTP status, custom error codes, request methods, or URL patterns (including RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Structured Transformation`}),` — transform raw network errors into structured application-level error items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Validation`}),` — support for custom validation functions for complex error identification scenarios.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): this`}),` — Adds one or more error items or lists to the internal storage.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`identification`,children:`Identification`}),`
`,c.jsx(t.h4,{id:`find`,children:c.jsx(t.code,{children:`find`})}),`
`,c.jsx(t.p,{children:`Finds a matching error item in the storage by analyzing the response. It automatically attempts to extract the error code and message from the response body.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — The HTTP method used for the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — The Fetch API response object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorStorageItem>`}),` — The matched error item or a generated error item if no match is found.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const errorItem = await errorStorage.find(ApiMethodItem.get, response);

if (errorItem.code === 'USER_NOT_FOUND') {
  // Handle specific error
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`apierrorstorageitem`,children:`ApiErrorStorageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string | RegExp`}),` — URL string or regular expression to match the request URL. Patterns with `,c.jsx(t.code,{children:`g`}),` or `,c.jsx(t.code,{children:`y`}),` start each check at position `,c.jsx(t.code,{children:`0`}),` and keep the original pattern's `,c.jsx(t.code,{children:`lastIndex`}),` intact.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — HTTP method required for the match.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string | number`}),` — Optional error code to match against the JSON body.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — Optional HTTP status code to match.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: (response: Response) => boolean`}),` — Optional custom validation function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string | ((response?: Response) => string)`}),` — Optional error message or message factory.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};