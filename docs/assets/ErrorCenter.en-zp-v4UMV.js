import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenter - Error Management`}),`
`,c.jsx(t.h1,{id:`errorcenter-class`,children:`ErrorCenter Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` is the central tool for managing all errors in the application. It allows you to register possible error causes in one place, configure the reaction to them (e.g., showing notifications), and trigger them from any part of the code.`]}),`
`,c.jsxs(t.p,{children:[`The static facade uses `,c.jsx(t.code,{children:`ServerStorage`}),` to reuse one `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` per SSR request. In the browser and in Node.js outside a request, it uses the current runtime's in-memory storage.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Merges input cause data with a matching entry from the active instance registry according to priority.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Starts the processing. Searches the registry, merges data, and calls the appropriate callbacks.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`verification--access`,children:`Verification & Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Checks if an error is registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Returns error data from the registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHandler(): ErrorCenterHandler`}),` — Returns the internal handler dispatcher.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ErrorCenterInstance`}),` — Returns the instance for the active storage context.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration--lifecycle`,children:`Configuration & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Adds a single error cause.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Adds a list of errors (batch registration).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Registers a callback for all errors in the active instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Registers a reaction to a group of errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Batch registration of several handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Removes an error cause from the registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Removes a handler or an entire group of handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Removes a global callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Resets registered handlers and global callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Sets the console output flag or filter function.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Group name (e.g., 'api', 'auth') or `,c.jsx(t.code,{children:`undefined`}),` for a general handler.`]}),`
`,c.jsx(t.h4,{id:`errorcentercauseitem`,children:c.jsx(t.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(t.p,{children:[`Object describing an error: `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),` (required), `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage-guide`,children:`Usage Guide`}),`
`,c.jsx(t.h3,{id:`step-1-registration-registry`,children:`Step 1: Registration (Registry)`}),`
`,c.jsx(t.p,{children:`Create an error dictionary to store texts separately from the code.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Login Failed',
  message: 'Invalid password.'
})
`})}),`
`,c.jsx(t.h3,{id:`step-2-subscription-handlers`,children:`Step 2: Subscription (Handlers)`}),`
`,c.jsx(t.p,{children:`Specify how the application should react to an error group.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(t.h3,{id:`step-3-execution-execution`,children:`Step 3: Execution (Execution)`}),`
`,c.jsx(t.p,{children:`Trigger the error by its code and group.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(t.h2,{id:`standard-error-causes`,children:`Standard Error Causes`}),`
`,c.jsx(t.p,{children:`The class already contains pre-defined descriptions for common situations.`}),`
`,c.jsxs(t.h4,{id:`api-group-api`,children:[`API Group (`,c.jsx(t.code,{children:`api`}),`)`]}),`
`,c.jsx(t.p,{children:`Used for network request errors.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`forbidden`}),` — Forbidden (403).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`notFound`}),` — Resource not found (404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`offline`}),` — No internet connection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`server`}),` — Internal server error (500).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`timeout`}),` — Request timeout.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unauthorized`}),` — Authorization error (401).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unknown`}),` — Unknown error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`cacheClear`}),`, `,c.jsx(t.strong,{children:`cacheGet`}),`, `,c.jsx(t.strong,{children:`cacheRemove`}),`, `,c.jsx(t.strong,{children:`cacheSet`}),` — Cache errors.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`intl-group-intl`,children:[`Intl Group (`,c.jsx(t.code,{children:`intl`}),`)`]}),`
`,c.jsx(t.p,{children:`Errors during data formatting (dates, numbers, etc.).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`datetime`}),`, `,c.jsx(t.strong,{children:`display`}),`, `,c.jsx(t.strong,{children:`number`}),`, `,c.jsx(t.strong,{children:`plural`}),`, `,c.jsx(t.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalid`}),` — Invalid date or incorrect format.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`storage-group-storage`,children:[`Storage Group (`,c.jsx(t.code,{children:`storage`}),`)`]}),`
`,c.jsx(t.p,{children:`Errors during interaction with local or server storage.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`context`}),` — Missing context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`error`}),` — General read/write failure.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`other-groups`,children:`Other Groups`}),`
`,c.jsxs(t.p,{children:[`These groups use a universal error code `,c.jsx(t.code,{children:`error`}),`. Triggering is done via `,c.jsx(t.code,{children:`ErrorCenter.on({ group: 'group_name', code: 'error' })`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`broadcast`}),` — Errors in data exchange between browser tabs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`hydration`}),` — Error during data synchronization between server and client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`share`}),` — Error when trying to share content (Sharing API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`transformation`}),` — Error during data transformation or parsing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`integration-with-notification-system`,children:`Integration with Notification System`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h3,{id:`working-with-custom-groups`,children:`Working with Custom Groups`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// On-the-fly registration
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'File Too Large',
  message: 'Max 5MB'
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};