import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiStatus - API Status Management`}),`
`,c.jsx(t.h1,{id:`apistatus-class`,children:`ApiStatus Class`}),`
`,c.jsx(t.p,{children:`A class dedicated to tracking and managing the state of an API request. It securely holds the current HTTP status, error messages, and the parsed response body, allowing applications to react to real-time changes utilizing state abstractions.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiStatus`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for tracking request states. In most cases, it is recommended to interact with request status through the `,c.jsx(t.code,{children:`status`}),` property of the `,c.jsx(t.code,{children:`ApiInstance`}),` result or the global `,c.jsx(t.code,{children:`Api`}),` execution flow.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized State`}),` — holds everything related to the result of an API call: HTTP status, custom texts, raw response data, and generated messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — setters return `,c.jsx(t.code,{children:`this`}),`, allowing multiple state changes to be chained elegantly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Message Extraction`}),` — intelligently attempts to parse and pull human-readable `,c.jsx(t.code,{children:`message`}),` fields directly from structured server responses.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Returns the raw data payload from the last successful request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string`}),` — Returns the server message pulled from a successful response or a manually set message.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiStatusItem | undefined`}),` — Returns the complete status data object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | undefined`}),` — Returns the execution status code extracted from the response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number | undefined`}),` — Returns the HTTP status code (e.g., `,c.jsx(t.code,{children:`200`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusText(): string | undefined`}),` — Returns the status text (e.g., `,c.jsx(t.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Returns the last status validation type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): string | undefined`}),` — Returns the recorded error message.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(data: ApiStatusItem): this`}),` — Sets multiple status fields at once.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Sets the HTTP status code and text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setError(error?: string): this`}),` — Records an error message string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastCode(code?: string): this`}),` — Sets the last execution code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastResponse(response?: unknown): this`}),` — Records a server response and automatically extracts `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),`, and `,c.jsx(t.code,{children:`status`}),` if present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Sets the custom API status type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastMessage(message?: string): this`}),` — Explicitly records a message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets all status item data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apistatusitem`,children:c.jsx(t.code,{children:`ApiStatusItem`})}),`
`,c.jsx(t.p,{children:`A complete representation of a request status.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — HTTP status code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — HTTP status text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — Error message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — Last response data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — Last status type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastCode?: string`}),` — Last response code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — Last message.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};