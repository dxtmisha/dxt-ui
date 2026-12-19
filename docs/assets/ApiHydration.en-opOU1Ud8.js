import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiHydration - API Data Hydration`}),`
`,c.jsx(n.h1,{id:`apihydration-class`,children:`ApiHydration Class`}),`
`,c.jsx(n.p,{children:`A class for collecting API data for hydration on the client side during SSR (Server-Side Rendering). It allows the server to capture API responses during the initial render and pass them to the client, preventing redundant network requests when the application initializes in the browser.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHydration`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for SSR data management. In most cases, it is recommended to interact with hydration through the global `,c.jsx(n.code,{children:`Api`}),` object using methods like `,c.jsx(n.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Optimization`}),` — reduces the number of requests after the page loads by reusing server-side data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Capture`}),` — automatically collects successful API responses marked for global use.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`HTML Embedding`}),` — generates a safe `,c.jsx(n.code,{children:`<script>`}),` tag with JSON-serialized data for embedding in the document.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Client Synchronization`}),` — allows `,c.jsx(n.code,{children:`ApiResponse`}),` to load hydrated data automatically on the client side.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`toclient`,children:c.jsx(n.code,{children:`toClient`})}),`
`,c.jsxs(n.p,{children:[`Saves the API response for client-side hydration. This method only executes on the server and only for requests where `,c.jsx(n.code,{children:`global`}),` is set to true.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — The API request configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: T`}),` — The data payload to be hydrated on the client.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`tostring`,children:c.jsx(n.code,{children:`toString`})}),`
`,c.jsxs(n.p,{children:[`Returns a string representation of the captured hydration data, wrapped in a safe `,c.jsx(n.code,{children:`<script>`}),` tag with a unique ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — The formatted HTML script tag.`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initResponse(response: ApiResponse): void`}),` — Initializes the `,c.jsx(n.code,{children:`ApiResponse`}),` instance with hydration data if running in a DOM environment.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apihydrationlist`,children:c.jsx(n.code,{children:`ApiHydrationList`})}),`
`,c.jsx(n.p,{children:`A list of captured API responses for hydration.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — The API endpoint path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — The HTTP method used.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — The request payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — The response unwrapping mode used for matching. New records use `,c.jsx(n.code,{children:`true`}),` when the request omits `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any`}),` — The server response data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`guide-hydration-mechanics`,children:`Guide: Hydration Mechanics`}),`
`,c.jsx(n.p,{children:`The following rules and conditions define how the hydration system captures and transfers data between the server and the browser:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Flag`}),` — only requests where the `,c.jsx(n.code,{children:`global`}),` property is set to `,c.jsx(n.code,{children:`true`}),` in the configuration are captured for hydration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Handling`}),` — the `,c.jsx(n.code,{children:`global`}),` flag is automatically set to `,c.jsx(n.code,{children:`true`}),` for all `,c.jsx(n.code,{children:`GET`}),` requests. Other methods require explicit manual enabling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Server Execution`}),` — data capture occurs exclusively on the server side (where `,c.jsx(n.code,{children:`isDomRuntime()`}),` is false).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};