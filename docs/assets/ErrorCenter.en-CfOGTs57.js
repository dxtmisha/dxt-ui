import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenter - Error Management`}),`
`,c.jsx(n.h1,{id:`errorcenter-class`,children:`ErrorCenter Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` is the central tool for managing all errors in the application. It allows you to register possible error causes in one place, configure the reaction to them (e.g., showing notifications), and trigger them from any part of the code.`]}),`
`,c.jsxs(n.p,{children:[`The static facade uses `,c.jsx(n.code,{children:`ServerStorage`}),` to reuse one `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` per SSR request. In the browser and in Node.js outside a request, it uses the current runtime's in-memory storage.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Merges input cause data with a matching entry from the active instance registry according to priority.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Starts the processing. Searches the registry, merges data, and calls the appropriate callbacks.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Checks if an error is registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Returns error data from the registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHandler(): ErrorCenterHandler`}),` — Returns the internal handler dispatcher.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ErrorCenterInstance`}),` — Returns the instance for the active storage context.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Adds a single error cause.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Adds a list of errors (batch registration).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Registers a callback for all errors in the active instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Registers a reaction to a group of errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Batch registration of several handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Removes an error cause from the registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Removes a handler or an entire group of handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Removes a global callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Resets registered handlers and global callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Group name (e.g., 'api', 'auth') or `,c.jsx(n.code,{children:`undefined`}),` for a general handler.`]}),`
`,c.jsx(n.h4,{id:`errorcentercauseitem`,children:c.jsx(n.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(n.p,{children:[`Object describing an error: `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),` (required), `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage-guide`,children:`Usage Guide`}),`
`,c.jsx(n.h3,{id:`step-1-registration-registry`,children:`Step 1: Registration (Registry)`}),`
`,c.jsx(n.p,{children:`Create an error dictionary to store texts separately from the code.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Login Failed',
  message: 'Invalid password.'
})
`})}),`
`,c.jsx(n.h3,{id:`step-2-subscription-handlers`,children:`Step 2: Subscription (Handlers)`}),`
`,c.jsx(n.p,{children:`Specify how the application should react to an error group.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(n.h3,{id:`step-3-execution-execution`,children:`Step 3: Execution (Execution)`}),`
`,c.jsx(n.p,{children:`Trigger the error by its code and group.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(n.h2,{id:`standard-error-causes`,children:`Standard Error Causes`}),`
`,c.jsx(n.p,{children:`The class already contains pre-defined descriptions for common situations.`}),`
`,c.jsxs(n.h4,{id:`api-group-api`,children:[`API Group (`,c.jsx(n.code,{children:`api`}),`)`]}),`
`,c.jsx(n.p,{children:`Used for network request errors.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`forbidden`}),` — Forbidden (403).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`notFound`}),` — Resource not found (404).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`offline`}),` — No internet connection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`server`}),` — Internal server error (500).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`timeout`}),` — Request timeout.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unauthorized`}),` — Authorization error (401).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unknown`}),` — Unknown error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`cacheClear`}),`, `,c.jsx(n.strong,{children:`cacheGet`}),`, `,c.jsx(n.strong,{children:`cacheRemove`}),`, `,c.jsx(n.strong,{children:`cacheSet`}),` — Cache errors.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`intl-group-intl`,children:[`Intl Group (`,c.jsx(n.code,{children:`intl`}),`)`]}),`
`,c.jsx(n.p,{children:`Errors during data formatting (dates, numbers, etc.).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`datetime`}),`, `,c.jsx(n.strong,{children:`display`}),`, `,c.jsx(n.strong,{children:`number`}),`, `,c.jsx(n.strong,{children:`plural`}),`, `,c.jsx(n.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalid`}),` — Invalid date or incorrect format.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`storage-group-storage`,children:[`Storage Group (`,c.jsx(n.code,{children:`storage`}),`)`]}),`
`,c.jsx(n.p,{children:`Errors during interaction with local or server storage.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`context`}),` — Missing context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`error`}),` — General read/write failure.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`other-groups`,children:`Other Groups`}),`
`,c.jsxs(n.p,{children:[`These groups use a universal error code `,c.jsx(n.code,{children:`error`}),`. Triggering is done via `,c.jsx(n.code,{children:`ErrorCenter.on({ group: 'group_name', code: 'error' })`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`broadcast`}),` — Errors in data exchange between browser tabs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`hydration`}),` — Error during data synchronization between server and client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`share`}),` — Error when trying to share content (Sharing API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`transformation`}),` — Error during data transformation or parsing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`integration-with-notification-system`,children:`Integration with Notification System`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

// Set up once at app startup
ErrorCenter.addHandler('api', (cause) => {
  Toast.show(cause.label || 'Error', cause.message);
});

// Use in any service
async function loadData() {
  try {
    const data = await fetch('/api');
  } catch (e) {
    ErrorCenter.on({ group: 'api', code: 'server', details: e });
  }
}
`})}),`
`,c.jsx(n.h3,{id:`working-with-custom-groups`,children:`Working with Custom Groups`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// On-the-fly registration
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'File Too Large',
  message: 'Max 5MB'
});
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};