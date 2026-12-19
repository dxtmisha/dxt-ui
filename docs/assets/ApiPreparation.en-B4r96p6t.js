import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ApiPreparation - API Request Preparation`}),`
`,c.jsx(n.h1,{id:`apipreparation-class`,children:`ApiPreparation Class`}),`
`,c.jsx(n.p,{children:`A specialized class designed to handle tasks and side effects immediately before and after an API request execution. It serves to intercept requests globally via tracking hooks, enabling state manipulation or triggering of global logic like token refreshes or logging.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiPreparation`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for managing request lifecycles. In most cases, it is recommended to interact with hooks through the `,c.jsx(n.code,{children:`setPreparation`}),` and `,c.jsx(n.code,{children:`setEnd`}),` methods of the main `,c.jsx(n.code,{children:`Api`}),` instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bounded Waiting`}),` — each request waits while a preparation hook is active, up to its own waiting limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Interception`}),` — provides a single point of entry and exit for all network traffic initiated by its parent manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request Replay`}),` — post-request hooks can signal the system to automatically retry a request after state changes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Executes the registered preparation callback. If hooks are already active, it waits for them to finish or for the waiting limit to expire.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Whether the hook is enabled for the current request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — The configuration for the upcoming request.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.h4,{id:`makeend`,children:c.jsx(n.code,{children:`makeEnd`})}),`
`,c.jsx(n.p,{children:`Executes the registered analysis callback after a request completes.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active: boolean`}),` — Whether the hook is enabled for the current request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`query: Response`}),` — The native Fetch API response object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — The configuration used for the request.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<ApiPreparationEnd>`}),` — An object controlling the next steps (e.g., reset, data injection).`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Registers or clears a function to run before every enabled request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Registers or clears a function to run after every enabled response.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`apipreparationend`,children:c.jsx(n.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(n.p,{children:`Result of the analysis hook execution.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset?: boolean`}),` — If true, the request will be aborted and restarted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: any`}),` — Custom data to pass along.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`guide-mechanics-of-hooks`,children:`Guide: Mechanics of Hooks`}),`
`,c.jsx(n.p,{children:`The following rules and conditions define how the preparation system synchronizes and manages lifecycle hooks:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronization`}),` — each request checks for active `,c.jsx(n.code,{children:`setPreparation`}),` hooks every 160 ms, up to 32 times. When its limit expires, it may start its hook while another is still active. New requests count their wait while any hook remains active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Injection`}),` — the `,c.jsx(n.code,{children:`apiFetch`}),` object is passed to the hooks by reference. Modifying its properties (like headers or request body) inside `,c.jsx(n.code,{children:`setPreparation`}),` directly affects the physical network call that follows.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flow Control (Reset)`}),` — the `,c.jsx(n.code,{children:`setEnd`}),` hook can return `,c.jsx(n.code,{children:`{ reset: true }`}),`. When this flag is detected, the `,c.jsx(n.code,{children:`ApiInstance`}),` will abort the current request chain and immediately restart it from the preparation phase. This is primarily used for silent, automatic token refreshing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Execution Scope`}),` — hooks only run if they are explicitly enabled in the request configuration. By default, `,c.jsx(n.code,{children:`globalPreparation`}),` and `,c.jsx(n.code,{children:`globalEnd`}),` are set to true in `,c.jsx(n.code,{children:`ApiFetch`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};