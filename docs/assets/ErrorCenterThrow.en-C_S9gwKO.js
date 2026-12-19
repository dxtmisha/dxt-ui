import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterThrow - Dispatch & Throw Error`}),`
`,c.jsx(n.h1,{id:`errorcenterthrow-class`,children:`ErrorCenterThrow Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterThrow`}),` is a `,c.jsx(n.strong,{children:`static facade`}),` around `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` that combines centralized error reporting and exception throwing into a single operation. Calling `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` first dispatches the error through the active `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` (triggering handlers, callbacks, and console logging) and immediately throws an `,c.jsx(n.code,{children:`ErrorCenterError`}),` populated with the merged cause metadata.`]}),`
`,c.jsxs(n.p,{children:[`The static facade uses `,c.jsx(n.code,{children:`ServerStorage`}),` to reuse one `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` per SSR request. In the browser and in Node.js outside a request, it uses the current runtime's in-memory storage.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Interface`}),` — dispatch and throw errors without manual instantiation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isolation`}),` — manages one `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` per request context via `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Registry Metadata Merging`}),` — resolves the thrown `,c.jsx(n.code,{children:`ErrorCenterError`}),` via `,c.jsx(n.code,{children:`errorCenter.assign(cause)`}),` so registered `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, and `,c.jsx(n.code,{children:`priority`}),` rules apply consistently.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Strong TypeScript `,c.jsx(n.code,{children:`never`}),` Contract`]}),` — `,c.jsx(n.code,{children:`on<D = unknown>(...)`}),` and `,c.jsx(n.code,{children:`handle<D = unknown>(...)`}),` guarantee non-returning control flow and preserve typed `,c.jsx(n.code,{children:`details`}),` on the thrown `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Double-Report Prevention`}),` — `,c.jsx(n.code,{children:`handle()`}),` rethrows existing `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances directly without triggering `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` handlers again.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Returns the `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` for the active storage context.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` — the active request-isolated instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const instance = ErrorCenterThrow.getItem()
`})}),`
`,c.jsx(n.h3,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Dispatches the error cause through the active `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` and throws an `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),` containing the merged cause data.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — structured error cause details (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(n.code,{children:`Error`}),` options (such as `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`never`}),` — never returns normally; always throws `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenterThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(n.h3,{id:`handle`,children:c.jsx(n.code,{children:`handle`})}),`
`,c.jsxs(n.p,{children:[`Handles a caught error without double-reporting `,c.jsx(n.code,{children:`ErrorCenterError`}),` instances. If `,c.jsx(n.code,{children:`error`}),` is an `,c.jsx(n.code,{children:`ErrorCenterError`}),`, rethrows it directly; otherwise delegates to `,c.jsx(n.code,{children:`on(cause, resolvedOptions)`}),`, automatically preserving `,c.jsx(n.code,{children:`error`}),` in `,c.jsx(n.code,{children:`Error.cause`}),` when `,c.jsx(n.code,{children:`error`}),` is defined and `,c.jsx(n.code,{children:`options.cause`}),` is not explicitly provided.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — structured error cause details (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — caught error instance or value to inspect (automatically forwarded as `,c.jsx(n.code,{children:`Error.cause`}),` when defined and `,c.jsx(n.code,{children:`options.cause`}),` is omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(n.code,{children:`Error`}),` options (such as `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`never`}),` — never returns normally; rethrows `,c.jsx(n.code,{children:`error`}),` (when it is `,c.jsx(n.code,{children:`ErrorCenterError`}),`) or throws `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // Operation that may throw either ErrorCenterError or an unexpected Error
} catch (error) {
  ErrorCenterThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`using-the-static-facade`,children:`Using the Static Facade`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

try {
  ErrorCenterThrow.on({
    group: 'api',
    code: 'unauthorized',
    details: { endpoint: '/profile' }
  })
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getCode())    // 'unauthorized'
    console.log(error.getMessage()) // Default message from registry
    console.log(error.getDetails()) // { endpoint: '/profile' }
  }
}
`})}),`
`,c.jsx(n.h3,{id:`using-a-custom-errorcenterinstance`,children:`Using a Custom ErrorCenterInstance`}),`
`,c.jsxs(n.p,{children:[`For isolated custom `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` instances, instantiate `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` directly:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  ErrorCenterHandler,
  ErrorCenterInstance,
  ErrorCenterThrowInstance
} from '@dxtmisha/functional-basic'

const localInstance = new ErrorCenterInstance(
  [{ group: 'storage', code: 'readFailed', message: 'Failed to read configuration.' }],
  new ErrorCenterHandler([], false)
)

const localThrow = new ErrorCenterThrowInstance(localInstance)

try {
  throw new SyntaxError('Unexpected token')
} catch (originalError) {
  localThrow.on(
    { group: 'storage', code: 'readFailed', details: { key: 'settings' } },
    { cause: originalError }
  )
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};