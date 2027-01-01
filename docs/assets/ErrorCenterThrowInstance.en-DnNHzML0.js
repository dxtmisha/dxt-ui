import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ErrorCenterThrowInstance - Dispatch & Throw Error Instance`}),`
`,c.jsx(t.h1,{id:`errorcenterthrowinstance-class`,children:`ErrorCenterThrowInstance Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` is a `,c.jsx(t.strong,{children:`wrapper class`}),` around `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` that combines centralized error reporting and exception throwing into a single operation. Calling `,c.jsx(t.code,{children:`on()`}),` first dispatches the error through `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (triggering handlers, callbacks, and console logging) and immediately throws an `,c.jsx(t.code,{children:`ErrorCenterError`}),` populated with the merged cause metadata.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Dispatch & Throw`}),` — prevents forgetting either error telemetry/logging or throwing an exception.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Registry Metadata Merging`}),` — resolves the thrown `,c.jsx(t.code,{children:`ErrorCenterError`}),` via `,c.jsx(t.code,{children:`errorCenter.assign(cause)`}),` so registered `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, and `,c.jsx(t.code,{children:`priority`}),` rules apply consistently.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Dependency Injection Ready`}),` — defaults to `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),` (request-isolated via `,c.jsx(t.code,{children:`ServerStorage`}),`) or accepts any custom `,c.jsx(t.code,{children:`ErrorCenterInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Strong TypeScript `,c.jsx(t.code,{children:`never`}),` Contract`]}),` — `,c.jsx(t.code,{children:`on<D = unknown>(...)`}),` and `,c.jsx(t.code,{children:`handle<D = unknown>(...)`}),` guarantee non-returning control flow and preserve typed `,c.jsx(t.code,{children:`details`}),` on the thrown `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Double-Report Prevention`}),` — `,c.jsx(t.code,{children:`handle()`}),` rethrows existing `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances directly without triggering `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` handlers again.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, call `,c.jsx(t.code,{children:`new ErrorCenterThrowInstance(errorCenter?)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — target `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (defaults to `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

const errorThrow = new ErrorCenterThrowInstance()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Dispatches the error cause through the bound `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` and throws an `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),` containing the merged cause data.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — structured error cause details (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(t.code,{children:`Error`}),` options (such as `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`never`}),` — never returns normally; always throws `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`errorThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(t.h3,{id:`handle`,children:c.jsx(t.code,{children:`handle`})}),`
`,c.jsxs(t.p,{children:[`Handles a caught error without double-reporting `,c.jsx(t.code,{children:`ErrorCenterError`}),` instances. If `,c.jsx(t.code,{children:`error`}),` is an `,c.jsx(t.code,{children:`ErrorCenterError`}),`, rethrows it directly; otherwise delegates to `,c.jsx(t.code,{children:`on(cause, resolvedOptions)`}),`, automatically preserving `,c.jsx(t.code,{children:`error`}),` in `,c.jsx(t.code,{children:`Error.cause`}),` when `,c.jsx(t.code,{children:`error`}),` is defined and `,c.jsx(t.code,{children:`options.cause`}),` is not explicitly provided.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — structured error cause details (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — caught error instance or value to inspect (automatically forwarded as `,c.jsx(t.code,{children:`Error.cause`}),` when defined and `,c.jsx(t.code,{children:`options.cause`}),` is omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — standard `,c.jsx(t.code,{children:`Error`}),` options (such as `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`never`}),` — never returns normally; rethrows `,c.jsx(t.code,{children:`error`}),` (when it is `,c.jsx(t.code,{children:`ErrorCenterError`}),`) or throws `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // Operation that may throw either ErrorCenterError or an unexpected Error
} catch (error) {
  errorThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`using-the-active-global-errorcenter`,children:`Using the Active Global ErrorCenter`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

const errorThrow = new ErrorCenterThrowInstance()

try {
  errorThrow.on({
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
`,c.jsx(t.h3,{id:`passing-a-custom-instance-and-original-error-cause`,children:`Passing a Custom Instance and Original Error Cause`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
  // Some failing operation
  throw new SyntaxError('Unexpected token')
} catch (originalError) {
  localThrow.on(
    { group: 'storage', code: 'readFailed', details: { key: 'settings' } },
    { cause: originalError }
  )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};