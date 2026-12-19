import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiStatus - API Status Management`}),`
`,c.jsx(n.h1,{id:`apistatus-class`,children:`ApiStatus Class`}),`
`,c.jsx(n.p,{children:`A class dedicated to tracking and managing the state of an API request. It securely holds the current HTTP status, error messages, and the parsed response body, allowing applications to react to real-time changes utilizing state abstractions.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiStatus`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for tracking request states. In most cases, it is recommended to interact with request status through the `,c.jsx(n.code,{children:`status`}),` property of the `,c.jsx(n.code,{children:`ApiInstance`}),` result or the global `,c.jsx(n.code,{children:`Api`}),` execution flow.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized State`}),` — holds everything related to the result of an API call: HTTP status, custom texts, raw response data, and generated messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — setters return `,c.jsx(n.code,{children:`this`}),`, allowing multiple state changes to be chained elegantly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Message Extraction`}),` — intelligently attempts to parse and pull human-readable `,c.jsx(n.code,{children:`message`}),` fields directly from structured server responses.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Returns the raw data payload from the last successful request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string`}),` — Returns the server message pulled from a successful response or a manually set message.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiStatusItem | undefined`}),` — Returns the complete status data object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | undefined`}),` — Returns the execution status code extracted from the response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number | undefined`}),` — Returns the HTTP status code (e.g., `,c.jsx(n.code,{children:`200`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusText(): string | undefined`}),` — Returns the status text (e.g., `,c.jsx(n.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Returns the last status validation type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): string | undefined`}),` — Returns the recorded error message.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(data: ApiStatusItem): this`}),` — Sets multiple status fields at once.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Sets the HTTP status code and text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setError(error?: string): this`}),` — Records an error message string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastCode(code?: string): this`}),` — Sets the last execution code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastResponse(response?: unknown): this`}),` — Records a server response and automatically extracts `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`code`}),`, and `,c.jsx(n.code,{children:`status`}),` if present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Sets the custom API status type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastMessage(message?: string): this`}),` — Explicitly records a message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all status item data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apistatusitem`,children:c.jsx(n.code,{children:`ApiStatusItem`})}),`
`,c.jsx(n.p,{children:`A complete representation of a request status.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — HTTP status code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusText?: string`}),` — HTTP status text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: string`}),` — Error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastResponse?: any`}),` — Last response data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastStatus?: ApiStatusType`}),` — Last status type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastCode?: string`}),` — Last response code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastMessage?: string`}),` — Last message.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};