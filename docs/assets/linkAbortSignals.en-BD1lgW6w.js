import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/linkAbortSignals - Link AbortSignals to an AbortController`}),`
`,c.jsx(n.h1,{id:`linkabortsignals`,children:c.jsx(n.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(n.p,{children:[`Links one or more optional `,c.jsx(n.code,{children:`AbortSignal`}),` instances to a target `,c.jsx(n.code,{children:`AbortController`}),` so that aborting any source signal immediately aborts the controller with the exact same `,c.jsx(n.code,{children:`reason`}),`. Returns both the `,c.jsx(n.code,{children:`controller`}),` and an idempotent `,c.jsx(n.code,{children:`cleanup()`}),` callback to detach listeners and prevent memory leaks.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Returns immediately with a no-op `,c.jsx(n.code,{children:`cleanup()`}),` if the target `,c.jsx(n.code,{children:`controller`}),` is already aborted or the input list is empty.`]}),`
`,c.jsxs(n.li,{children:[`Ignores `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, and self-references (`,c.jsx(n.code,{children:`signal === controller.signal`}),`), and deduplicates repeated signal references in `,c.jsx(n.code,{children:`O(n)`}),` time via `,c.jsx(n.code,{children:`Set`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Checks all source signals for pre-aborted state `,c.jsx(n.strong,{children:`before`}),` registering any event listeners: if any signal is already aborted, immediately aborts the controller with the first pre-aborted signal's `,c.jsx(n.code,{children:`reason`}),` and attaches zero listeners.`]}),`
`,c.jsxs(n.li,{children:[`Subscribes to each unique active signal using `,c.jsx(n.code,{children:`{ once: true }`}),`. As soon as any source signal aborts, automatically detaches all sibling listeners first and forwards `,c.jsx(n.code,{children:`signal.reason`}),` (including falsy reasons such as `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, or `,c.jsx(n.code,{children:`null`}),`) to `,c.jsx(n.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Calling `,c.jsx(n.code,{children:`cleanup()`}),` detaches all remaining `,c.jsx(n.code,{children:`abort`}),` listeners and clears internal references, making repeated calls safe no-ops.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Source abort signals to observe. `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, duplicates, and `,c.jsx(n.code,{children:`controller.signal`}),` itself are safely ignored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — Optional existing `,c.jsx(n.code,{children:`AbortController`}),` to link into (default: `,c.jsx(n.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Target abort controller aborted whenever any linked source signal aborts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Idempotent callback that detaches all registered `,c.jsx(n.code,{children:`abort`}),` listeners from the source signals.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};