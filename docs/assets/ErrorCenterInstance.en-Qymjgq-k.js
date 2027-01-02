import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterInstance - Error Instance`}),`
`,c.jsx(t.h1,{id:`errorcenterinstance-class`,children:`ErrorCenterInstance Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterInstance`}),` is the main engine of the error system. It combines an error registry and a handler manager. You can create independent instances of this class for different parts of the application to isolate their error processing logic.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolated Storage`}),` — maintaining a local list of error causes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Merging`}),` — automatic supplementation of error data based on a priority system.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Handling Delegation`}),` — using `,c.jsx(t.code,{children:`ErrorCenterHandler`}),` to trigger callback functions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — support for call chaining for configuration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, use the constructor `,c.jsx(t.code,{children:`ErrorCenterInstance(causes, handler)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes?: ErrorCenterCauseList`}),` — initial list of error causes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handler?: ErrorCenterHandler`}),` — handler instance (if not specified, a new one is created).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

const myErrorCenter = new ErrorCenterInstance([
  { group: 'api', code: '404', label: 'Not Found' }
])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Merges input cause data with a matching entry from the registry according to priority without mutating inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Starts the processing. Merges data from the registry with input data and passes it to the handler.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Checks if an error exists in the local registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Retrieves error data from the registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHandler(): ErrorCenterHandler`}),` — Returns the internal handler instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(cause: ErrorCenterCauseItem): this`}),` — Adds an error to the local registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(causes: ErrorCenterCauseList): this`}),` — Batch addition of errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Registers a global callback on any error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Registers a reaction to an error group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): this`}),` — Batch registration of reactions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(code: string, group?: ErrorCenterGroup): this`}),` — Removes an error cause from the registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Removes a handler or an entire group of handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Removes a global callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets all registered handlers and global callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`errorcentercauseitem`,children:c.jsx(t.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsx(t.p,{children:`Object describing a specific error.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — error group (e.g., 'api').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — unique error code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — priority level (default `,c.jsx(t.code,{children:`500`}),`). Used during data merging.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: string`}),` — error title.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — error description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: any`}),` — additional data.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlercallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),` — processing function.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`initialization-with-a-dictionary`,children:`Initialization with a Dictionary`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const myEC = new ErrorCenterInstance([
  { group: 'db', code: 'connection_lost', label: 'DB Unavailable' }
]);

myEC.addHandler('db', (cause) => alert(cause.label));
myEC.on({ group: 'db', code: 'connection_lost' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};