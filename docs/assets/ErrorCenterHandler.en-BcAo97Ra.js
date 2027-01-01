import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterHandler - Handler Management`}),`
`,c.jsx(t.h1,{id:`errorcenterhandler-class`,children:`ErrorCenterHandler Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterHandler`}),` is a manager for handling callback functions (handlers). It allows you to bind logic to specific error groups and execute it when a corresponding event occurs.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Handler Registration`}),` — convenient addition of callback functions to specific groups.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Handler`}),` — support for the `,c.jsx(t.code,{children:`undefined`}),` group, which catches any error without a specific handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Subscriber Isolation`}),` — starts group handlers followed by global callbacks, each in registration order. A throw or rejected promise produces a `,c.jsx(t.code,{children:`subscriberFailed`}),` diagnostic without interrupting dispatch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configurable Logging`}),` — console output includes the code, message, supplied details, and a server stack trace.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, use the constructor `,c.jsx(t.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers?: ErrorCenterHandlerList`}),` — initial list of handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — flag or filter function for console output (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

const handlers = new ErrorCenterHandler(
  [
    {
      group: 'api',
      handlers: [(cause) => console.log('API Error:', cause.code)]
    }
  ],
  false // Disable console logging
);
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Triggers the chain of handlers and logs to the console if enabled.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`verification`,children:`Verification`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Checks if there are handlers for a group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Returns a list of functions for a group.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Adds a single function to a group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Adds a global callback to be executed on any error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Batch registration of handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Removes a specific handler or an entire group of handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Removes a global callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets all registered handlers and global callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Group name (`,c.jsx(t.code,{children:`string`}),`) or `,c.jsx(t.code,{children:`undefined`}),` for global interception.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlercallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(t.p,{children:[`Callback function `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(t.p,{children:[`Console logging configuration option: `,c.jsx(t.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(t.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(t.p,{children:[`Callback function to check whether to log an error to console: `,c.jsx(t.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(t.h4,{id:`errorcenterhandleritem`,children:c.jsx(t.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(t.p,{children:`Link between a group and an array of its functions.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — target group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — list of functions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`isolated-manager-with-console-filtering`,children:`Isolated Manager with Console Filtering`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Filter console logging: only log errors with group 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};