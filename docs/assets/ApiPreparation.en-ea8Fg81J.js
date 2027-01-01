import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiPreparation - API Request Preparation`}),`
`,c.jsx(t.h1,{id:`apipreparation-class`,children:`ApiPreparation Class`}),`
`,c.jsx(t.p,{children:`A specialized class designed to handle tasks and side effects immediately before and after an API request execution. It serves to intercept requests globally via tracking hooks, enabling state manipulation or triggering of global logic like token refreshes or logging.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiPreparation`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for managing request lifecycles. In most cases, it is recommended to interact with hooks through the `,c.jsx(t.code,{children:`setPreparation`}),` and `,c.jsx(t.code,{children:`setEnd`}),` methods of the main `,c.jsx(t.code,{children:`Api`}),` instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bounded Waiting`}),` — each request waits while a preparation hook is active, up to its own waiting limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Interception`}),` — provides a single point of entry and exit for all network traffic initiated by its parent manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Request Replay`}),` — post-request hooks can signal the system to automatically retry a request after state changes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Executes the registered preparation callback. If hooks are already active, it waits for them to finish or for the waiting limit to expire.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Whether the hook is enabled for the current request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — The configuration for the upcoming request.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.h4,{id:`makeend`,children:c.jsx(t.code,{children:`makeEnd`})}),`
`,c.jsx(t.p,{children:`Executes the registered analysis callback after a request completes.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active: boolean`}),` — Whether the hook is enabled for the current request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — The native Fetch API response object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — The configuration used for the request.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),` — An object controlling the next steps (e.g., reset, data injection).`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(callback?: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Registers or clears a function to run before every enabled request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Registers or clears a function to run after every enabled response.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apipreparationend`,children:c.jsx(t.code,{children:`ApiPreparationEnd`})}),`
`,c.jsx(t.p,{children:`Result of the analysis hook execution.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — If true, the request will be aborted and restarted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — Custom data to pass along.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`guide-mechanics-of-hooks`,children:`Guide: Mechanics of Hooks`}),`
`,c.jsx(t.p,{children:`The following rules and conditions define how the preparation system synchronizes and manages lifecycle hooks:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronization`}),` — each request checks for active `,c.jsx(t.code,{children:`setPreparation`}),` hooks every 160 ms, up to 32 times. When its limit expires, it may start its hook while another is still active. New requests count their wait while any hook remains active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context Injection`}),` — the `,c.jsx(t.code,{children:`apiFetch`}),` object is passed to the hooks by reference. Modifying its properties (like headers or request body) inside `,c.jsx(t.code,{children:`setPreparation`}),` directly affects the physical network call that follows.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flow Control (Reset)`}),` — the `,c.jsx(t.code,{children:`setEnd`}),` hook can return `,c.jsx(t.code,{children:`{ reset: true }`}),`. When this flag is detected, the `,c.jsx(t.code,{children:`ApiInstance`}),` will abort the current request chain and immediately restart it from the preparation phase. This is primarily used for silent, automatic token refreshing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Execution Scope`}),` — hooks only run if they are explicitly enabled in the request configuration. By default, `,c.jsx(t.code,{children:`globalPreparation`}),` and `,c.jsx(t.code,{children:`globalEnd`}),` are set to true in `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};