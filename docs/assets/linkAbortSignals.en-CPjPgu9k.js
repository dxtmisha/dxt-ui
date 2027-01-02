import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/linkAbortSignals - Link AbortSignals to an AbortController`}),`
`,c.jsx(t.h1,{id:`linkabortsignals`,children:c.jsx(t.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(t.p,{children:[`Links one or more optional `,c.jsx(t.code,{children:`AbortSignal`}),` instances to a target `,c.jsx(t.code,{children:`AbortController`}),` so that aborting any source signal immediately aborts the controller with the exact same `,c.jsx(t.code,{children:`reason`}),`. Returns both the `,c.jsx(t.code,{children:`controller`}),` and an idempotent `,c.jsx(t.code,{children:`cleanup()`}),` callback to detach listeners and prevent memory leaks.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Returns immediately with a no-op `,c.jsx(t.code,{children:`cleanup()`}),` if the target `,c.jsx(t.code,{children:`controller`}),` is already aborted or the input list is empty.`]}),`
`,c.jsxs(t.li,{children:[`Ignores `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, and self-references (`,c.jsx(t.code,{children:`signal === controller.signal`}),`), and deduplicates repeated signal references in `,c.jsx(t.code,{children:`O(n)`}),` time via `,c.jsx(t.code,{children:`Set`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Checks all source signals for pre-aborted state `,c.jsx(t.strong,{children:`before`}),` registering any event listeners: if any signal is already aborted, immediately aborts the controller with the first pre-aborted signal's `,c.jsx(t.code,{children:`reason`}),` and attaches zero listeners.`]}),`
`,c.jsxs(t.li,{children:[`Subscribes to each unique active signal using `,c.jsx(t.code,{children:`{ once: true }`}),`. As soon as any source signal aborts, automatically detaches all sibling listeners first and forwards `,c.jsx(t.code,{children:`signal.reason`}),` (including falsy reasons such as `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, or `,c.jsx(t.code,{children:`null`}),`) to `,c.jsx(t.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Calling `,c.jsx(t.code,{children:`cleanup()`}),` detaches all remaining `,c.jsx(t.code,{children:`abort`}),` listeners and clears internal references, making repeated calls safe no-ops.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Source abort signals to observe. `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, duplicates, and `,c.jsx(t.code,{children:`controller.signal`}),` itself are safely ignored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — Optional existing `,c.jsx(t.code,{children:`AbortController`}),` to link into (default: `,c.jsx(t.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Target abort controller aborted whenever any linked source signal aborts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Idempotent callback that detaches all registered `,c.jsx(t.code,{children:`abort`}),` listeners from the source signals.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

// Link multiple optional signals to a new AbortController with guaranteed cleanup
const requestController = new AbortController()
const timeoutSignal = AbortSignal.timeout(5000)

const { controller, cleanup } = linkAbortSignals([
  requestController.signal,
  timeoutSignal,
  undefined
])

try {
  await fetch('/api/generate', { signal: controller.signal })
} finally {
  cleanup()
}

// Link into an existing custom AbortController
const sharedController = new AbortController()
const linked = linkAbortSignals([requestController.signal], sharedController)

requestController.abort(new Error('User cancelled'))
// sharedController.signal.aborted === true
// sharedController.signal.reason.message === 'User cancelled'

linked.cleanup()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};