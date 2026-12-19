import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterHandler - Handler Management`}),`
`,c.jsx(n.h1,{id:`errorcenterhandler-class`,children:`ErrorCenterHandler Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterHandler`}),` is a manager for handling callback functions (handlers). It allows you to bind logic to specific error groups and execute it when a corresponding event occurs.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Handler Registration`}),` — convenient addition of callback functions to specific groups.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Handler`}),` — support for the `,c.jsx(n.code,{children:`undefined`}),` group, which catches any error without a specific handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Subscriber Isolation`}),` — starts group handlers followed by global callbacks, each in registration order. A throw or rejected promise produces a `,c.jsx(n.code,{children:`subscriberFailed`}),` diagnostic without interrupting dispatch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configurable Logging`}),` — console output includes the code, message, supplied details, and a server stack trace.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an instance, use the constructor `,c.jsx(n.code,{children:`ErrorCenterHandler(handlers, isConsole)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers?: ErrorCenterHandlerList`}),` — initial list of handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConsole?: ErrorCenterHandlerIsConsole`}),` — flag or filter function for console output (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterHandler } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): this`}),` — Triggers the chain of handlers and logs to the console if enabled.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`verification`,children:`Verification`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(group?: ErrorCenterGroup): boolean`}),` — Checks if there are handlers for a group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(group?: ErrorCenterGroup): ErrorCenterHandlerItem | undefined`}),` — Returns a list of functions for a group.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): this`}),` — Adds a single function to a group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): this`}),` — Adds a global callback to be executed on any error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(handlers: ErrorCenterHandlerList): this`}),` — Batch registration of handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): this`}),` — Removes a specific handler or an entire group of handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): this`}),` — Removes a global callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all registered handlers and global callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): this`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Group name (`,c.jsx(n.code,{children:`string`}),`) or `,c.jsx(n.code,{children:`undefined`}),` for global interception.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlercallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerCallback`})}),`
`,c.jsxs(n.p,{children:[`Callback function `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => void | Promise<void>`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsole`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsole`})}),`
`,c.jsxs(n.p,{children:[`Console logging configuration option: `,c.jsx(n.code,{children:`boolean | ((cause: ErrorCenterCauseItem) => boolean)`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandlerisconsolecallback`,children:c.jsx(n.code,{children:`ErrorCenterHandlerIsConsoleCallback`})}),`
`,c.jsxs(n.p,{children:[`Callback function to check whether to log an error to console: `,c.jsx(n.code,{children:`(cause: ErrorCenterCauseItem) => boolean`}),`.`]}),`
`,c.jsx(n.h4,{id:`errorcenterhandleritem`,children:c.jsx(n.code,{children:`ErrorCenterHandlerItem`})}),`
`,c.jsx(n.p,{children:`Link between a group and an array of its functions.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — target group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`handlers: ErrorCenterHandlerCallback[]`}),` — list of functions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`isolated-manager-with-console-filtering`,children:`Isolated Manager with Console Filtering`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const uploadHandlers = new ErrorCenterHandler();

// Filter console logging: only log errors with group 'upload'
uploadHandlers.setIsConsole((cause) => cause.group === 'upload');

uploadHandlers.add('upload', (cause) => {
  if (cause.code === 'retry') {
    restartUpload();
  }
});

uploadHandlers.on({ group: 'upload', code: 'retry' });
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};