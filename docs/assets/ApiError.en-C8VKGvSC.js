import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiError - Error Utility (Static)`}),`
`,c.jsx(t.h1,{id:`apierror-class`,children:`ApiError Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ApiError`}),` class is a `,c.jsx(t.strong,{children:`Primary Utility (Static)`}),` for managing API error storage and identifying failures. It provides a centralized, singleton-based interface for registering error patterns and transforming raw network responses into structured `,c.jsx(t.code,{children:`ApiErrorItem`}),` objects.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Interface`}),` — manage error criteria and analyze responses without manual instantiation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe Singleton`}),` — utilizes `,c.jsx(t.code,{children:`ServerStorage`}),` to maintain isolated error storage across different requests during server-side rendering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pattern Registration`}),` — adds individual rules or lists to the current error storage.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`storage-management`,children:`Storage Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): ApiErrorStorage`}),` — Returns the current request's storage when an SSR context is available, or the shared storage for the page in the browser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Adds one or more error patterns to the current storage.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`analysis`,children:`Analysis`}),`
`,c.jsx(t.h4,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsxs(t.p,{children:[`Analyzes a raw Fetch response and creates a structured `,c.jsx(t.code,{children:`ApiErrorItem`}),` instance. This is the primary method for processing API failures.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethodItem`}),` — The HTTP method of the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: Response`}),` — The raw Fetch response object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<ApiErrorItem>`}),` — A structured error object containing analyzed details.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Handle network error
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};