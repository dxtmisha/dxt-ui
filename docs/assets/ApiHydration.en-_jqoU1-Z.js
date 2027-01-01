import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiHydration - API Data Hydration`}),`
`,c.jsx(t.h1,{id:`apihydration-class`,children:`ApiHydration Class`}),`
`,c.jsx(t.p,{children:`A class for collecting API data for hydration on the client side during SSR (Server-Side Rendering). It allows the server to capture API responses during the initial render and pass them to the client, preventing redundant network requests when the application initializes in the browser.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHydration`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for SSR data management. In most cases, it is recommended to interact with hydration through the global `,c.jsx(t.code,{children:`Api`}),` object using methods like `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Optimization`}),` — reduces the number of requests after the page loads by reusing server-side data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Capture`}),` — automatically collects successful API responses marked for global use.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`HTML Embedding`}),` — generates a safe `,c.jsx(t.code,{children:`<script>`}),` tag with JSON-serialized data for embedding in the document.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Client Synchronization`}),` — allows `,c.jsx(t.code,{children:`ApiResponse`}),` to load hydrated data automatically on the client side.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`toclient`,children:c.jsx(t.code,{children:`toClient`})}),`
`,c.jsxs(t.p,{children:[`Saves the API response for client-side hydration. This method only executes on the server and only for requests where `,c.jsx(t.code,{children:`global`}),` is set to true.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — The API request configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: T`}),` — The data payload to be hydrated on the client.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`tostring`,children:c.jsx(t.code,{children:`toString`})}),`
`,c.jsxs(t.p,{children:[`Returns a string representation of the captured hydration data, wrapped in a safe `,c.jsx(t.code,{children:`<script>`}),` tag with a unique ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string`}),` — The formatted HTML script tag.`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initResponse(response: ApiResponse): void`}),` — Initializes the `,c.jsx(t.code,{children:`ApiResponse`}),` instance with hydration data if running in a DOM environment.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apihydrationlist`,children:c.jsx(t.code,{children:`ApiHydrationList`})}),`
`,c.jsx(t.p,{children:`A list of captured API responses for hydration.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — The API endpoint path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethod`}),` — The HTTP method used.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — The request payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — The response unwrapping mode used for matching. New records use `,c.jsx(t.code,{children:`true`}),` when the request omits `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: any`}),` — The server response data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`guide-hydration-mechanics`,children:`Guide: Hydration Mechanics`}),`
`,c.jsx(t.p,{children:`The following rules and conditions define how the hydration system captures and transfers data between the server and the browser:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Flag`}),` — only requests where the `,c.jsx(t.code,{children:`global`}),` property is set to `,c.jsx(t.code,{children:`true`}),` in the configuration are captured for hydration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Handling`}),` — the `,c.jsx(t.code,{children:`global`}),` flag is automatically set to `,c.jsx(t.code,{children:`true`}),` for all `,c.jsx(t.code,{children:`GET`}),` requests. Other methods require explicit manual enabling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Server Execution`}),` — data capture occurs exclusively on the server side (where `,c.jsx(t.code,{children:`isDomRuntime()`}),` is false).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};