import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiDataReturn - API Response Data Processing`}),`
`,c.jsx(t.h1,{id:`apidatareturn-class`,children:`ApiDataReturn Class`}),`
`,c.jsx(t.p,{children:`A class for handling and processing data received from an API request. It transforms raw response data into a structured format, extracts metadata, and maps content according to the requested configuration.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDataReturn`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for handling and formatting API response data. In most cases, it is recommended to interact with results through the response returned by `,c.jsx(t.code,{children:`ApiInstance`}),` methods or the global `,c.jsx(t.code,{children:`Api`}),` object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Parsing`}),` — parses `,c.jsx(t.code,{children:`application/json`}),` and media types ending in `,c.jsx(t.code,{children:`+json`}),` as JSON, including `,c.jsx(t.code,{children:`application/vnd.api+json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Data Normalization`}),` — ensures that the returned object follows a consistent structure, even if the server response varies.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Extraction`}),` — automatically extracts common fields like `,c.jsx(t.code,{children:`success`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`code`}),`, and `,c.jsx(t.code,{children:`message`}),` from the root of the response and merges them into the data object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Configuration`}),` — supports custom processing logic via `,c.jsx(t.code,{children:`queryReturn`}),` and controls whether to unwrap the `,c.jsx(t.code,{children:`data`}),` field using `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`unsuccessful-responses`,children:`Unsuccessful responses`}),`
`,c.jsxs(t.p,{children:[`When the parsed root value is `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, or `,c.jsx(t.code,{children:`""`}),`, `,c.jsx(t.code,{children:`get()`}),` returns `,c.jsx(t.code,{children:`{ success: false }`}),`. A request through `,c.jsx(t.code,{children:`ApiInstance`}),` resolves with this flag and its usual HTTP metadata. `,c.jsx(t.code,{children:`isApiSuccess()`}),` returns `,c.jsx(t.code,{children:`false`}),` even when the HTTP status is 200.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async init(): Promise<this>`}),` — Initializes the class by reading and parsing data from the response object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiData<T>`}),` — Returns the processed and formatted data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAndStatus(status: ApiStatus): ApiData<T>`}),` — Returns the processed data injected with a `,c.jsx(t.code,{children:`statusObject`}),` from the provided status instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getData(): ApiData<T> | undefined`}),` — Returns the raw, unformatted data as initially read from the response.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`internal-logic-protected`,children:`Internal Logic (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readData(): Promise<ApiData<T>>`}),` — Low-level method that reads the response body and parses it as JSON or text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initData(): ApiData<T>`}),` — Formats the raw data according to configuration, handling property unwrapping.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initItem(data: Record<string, unknown>): ApiData<T>`}),` — Merges metadata fields from the response root into the main data object.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};