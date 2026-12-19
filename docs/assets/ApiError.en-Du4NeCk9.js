import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiError - Error Utility (Static)`}),`
`,c.jsx(n.h1,{id:`apierror-class`,children:`ApiError Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ApiError`}),` class is a `,c.jsx(n.strong,{children:`Primary Utility (Static)`}),` for managing API error storage and identifying failures. It provides a centralized, singleton-based interface for registering error patterns and transforming raw network responses into structured `,c.jsx(n.code,{children:`ApiErrorItem`}),` objects.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — manage error criteria and analyze responses without manual instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Singleton`}),` — utilizes `,c.jsx(n.code,{children:`ServerStorage`}),` to maintain isolated error storage across different requests during server-side rendering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pattern Registration`}),` — adds individual rules or lists to the current error storage.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`storage-management`,children:`Storage Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): ApiErrorStorage`}),` — Returns the current request's storage when an SSR context is available, or the shared storage for the page in the browser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(item: Partial<ApiErrorStorageItem> | Partial<ApiErrorStorageItem>[], url?: string | RegExp, method?: ApiMethodItem): void`}),` — Adds one or more error patterns to the current storage.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`analysis`,children:`Analysis`}),`
`,c.jsx(n.h4,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Analyzes a raw Fetch response and creates a structured `,c.jsx(n.code,{children:`ApiErrorItem`}),` instance. This is the primary method for processing API failures.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethodItem`}),` — The HTTP method of the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: Response`}),` — The raw Fetch response object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<ApiErrorItem>`}),` — A structured error object containing analyzed details.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`try {
  const response = await fetch('/api/user');
  if (!response.ok) {
    const errorItem = await ApiError.getItem(ApiMethodItem.get, response);
    console.error(errorItem.getMessage());
  }
} catch (e) {
  // Handle network error
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};