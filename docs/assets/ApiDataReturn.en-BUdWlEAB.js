import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiDataReturn - API Response Data Processing`}),`
`,c.jsx(n.h1,{id:`apidatareturn-class`,children:`ApiDataReturn Class`}),`
`,c.jsx(n.p,{children:`A class for handling and processing data received from an API request. It transforms raw response data into a structured format, extracts metadata, and maps content according to the requested configuration.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDataReturn`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for handling and formatting API response data. In most cases, it is recommended to interact with results through the response returned by `,c.jsx(n.code,{children:`ApiInstance`}),` methods or the global `,c.jsx(n.code,{children:`Api`}),` object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Parsing`}),` — parses `,c.jsx(n.code,{children:`application/json`}),` and media types ending in `,c.jsx(n.code,{children:`+json`}),` as JSON, including `,c.jsx(n.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Data Normalization`}),` — ensures that the returned object follows a consistent structure, even if the server response varies.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Extraction`}),` — automatically extracts common fields like `,c.jsx(n.code,{children:`success`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`code`}),`, and `,c.jsx(n.code,{children:`message`}),` from the root of the response and merges them into the data object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Configuration`}),` — supports custom processing logic via `,c.jsx(n.code,{children:`queryReturn`}),` and controls whether to unwrap the `,c.jsx(n.code,{children:`data`}),` field using `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`unsuccessful-responses`,children:`Unsuccessful responses`}),`
`,c.jsxs(n.p,{children:[`When the parsed root value is `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, or `,c.jsx(n.code,{children:`""`}),`, `,c.jsx(n.code,{children:`get()`}),` returns `,c.jsx(n.code,{children:`{ success: false }`}),`. A request through `,c.jsx(n.code,{children:`ApiInstance`}),` resolves with this flag and its usual HTTP metadata. `,c.jsx(n.code,{children:`isApiSuccess()`}),` returns `,c.jsx(n.code,{children:`false`}),` even when the HTTP status is 200.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async init(): Promise<this>`}),` — Initializes the class by reading and parsing data from the response object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiData<T>`}),` — Returns the processed and formatted data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Returns the processed data injected with a `,c.jsx(n.code,{children:`statusObject`}),` from the provided status instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): ApiData<T> | undefined`}),` — Returns the raw, unformatted data as initially read from the response.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`internal-logic-protected`,children:`Internal Logic (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readData(): Promise<ApiData<T>>`}),` — Low-level method that reads the response body and parses it as JSON or text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initData(): ApiData<T>`}),` — Formats the raw data according to configuration, handling property unwrapping.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Merges metadata fields from the response root into the main data object.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};