import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterInstance - Error Instance`}),`
`,c.jsx(n.h1,{id:`errorcenterinstance-class`,children:`ErrorCenterInstance Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterInstance`}),` is the main engine of the error system. It combines an error registry and a handler manager. You can create independent instances of this class for different parts of the application to isolate their error processing logic.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolated Storage`}),` — maintaining a local list of error causes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Merging`}),` — automatic supplementation of error data based on a priority system.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Handling Delegation`}),` — using `,c.jsx(n.code,{children:`ErrorCenterHandler`}),` to trigger callback functions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — support for call chaining for configuration.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an instance, use the constructor `,c.jsx(n.code,{children:`ErrorCenterInstance(causes, handler)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes?: ErrorCenterCauseList`}),` — initial list of error causes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handler?: ErrorCenterHandler`}),` — handler instance (if not specified, a new one is created).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

const myErrorCenter = new ErrorCenterInstance([
  { group: 'api', code: '404', label: 'Not Found' }
])
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Merges input cause data with a matching entry from the registry according to priority without mutating inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Starts the processing. Merges data from the registry with input data and passes it to the handler.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Checks if an error exists in the local registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Retrieves error data from the registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHandler(): ErrorCenterHandler`}),` — Returns the internal handler instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(cause: ErrorCenterCauseItem): this`}),` — Adds an error to the local registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(causes: ErrorCenterCauseList): this`}),` — Batch addition of errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Registers a global callback on any error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Registers a reaction to an error group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): this`}),` — Batch registration of reactions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(code: string, group?: ErrorCenterGroup): this`}),` — Removes an error cause from the registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Removes a handler or an entire group of handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Removes a global callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all registered handlers and global callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`errorcentercauseitem`,children:c.jsx(n.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsx(n.p,{children:`Object describing a specific error.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — error group (e.g., 'api').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — unique error code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — priority level (default `,c.jsx(n.code,{children:`500`}),`). Used during data merging.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: string`}),` — error title.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — error description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: any`}),` — additional data.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlercallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),` — processing function.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`initialization-with-a-dictionary`,children:`Initialization with a Dictionary`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const myEC = new ErrorCenterInstance([
  { group: 'db', code: 'connection_lost', label: 'DB Unavailable' }
]);

myEC.addHandler('db', (cause) => alert(cause.label));
myEC.on({ group: 'db', code: 'connection_lost' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};