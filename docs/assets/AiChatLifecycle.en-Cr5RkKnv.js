import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiChatLifecycle - Chat Turn Lifecycle Manager`}),`
`,c.jsx(t.h1,{id:`aichatlifecycle-class`,children:`AiChatLifecycle Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiChatLifecycle`}),` class manages generation lifecycle state for `,c.jsx(t.code,{children:`AiChat`}),`, including turn status tracking (`,c.jsx(t.code,{children:`status`}),`), overlapping request concurrency control (`,c.jsx(t.code,{children:`concurrency`}),`), synchronous slot reservation, sequential FIFO promise queuing, and centralized `,c.jsx(t.code,{children:`AbortController`}),` orchestration.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Race-Free Concurrency Policies`}),` — enforces `,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, and `,c.jsx(t.code,{children:`'allow'`}),` policies synchronously at slot acquisition time (`,c.jsx(t.code,{children:`activeSlots`}),` and `,c.jsx(t.code,{children:`pendingSlotControllers`}),`), preventing same-tick microtask races.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Abort Orchestration`}),` — tracks both active request controllers and pending reserved slot controllers, cancelling all of them safely via snapshot iteration in `,c.jsx(t.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Leak-Free Abort Signal Linking`}),` — delegates signal composition to `,c.jsx(t.code,{children:`linkAbortSignals()`}),` inside `,c.jsx(t.code,{children:`createAbortContext()`}),` and exposes an idempotent `,c.jsx(t.code,{children:`cleanup()`}),` callback to detach listeners and release controller references.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Status Change Deduplication & Fluent API`}),` — emits `,c.jsx(t.code,{children:`onStatusChange`}),` strictly when `,c.jsx(t.code,{children:`status`}),` transitions to a new value; setters and `,c.jsx(t.code,{children:`abort()`}),` return `,c.jsx(t.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe Instance Isolation`}),` — relies exclusively on standard Web/Node `,c.jsx(t.code,{children:`AbortController`}),` and per-instance state with zero DOM dependencies or shared globals.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — initial concurrency policy controlling overlapping chat turns (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, or `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state--configuration`,children:`State & Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when at least one active request controller is currently registered via `,c.jsx(t.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Returns the active concurrency policy for overlapping chat turns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Returns the current chat lifecycle status (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),`, or `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Updates the concurrency policy for subsequent `,c.jsx(t.code,{children:`acquireSlot()`}),` calls and returns `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Updates the lifecycle status, invokes `,c.jsx(t.code,{children:`onStatusChange(status)`}),` only if the value actually changed, and returns `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`concurrency--abort-orchestration`,children:`Concurrency & Abort Orchestration`}),`
`,c.jsx(t.h4,{id:`abort`,children:c.jsx(t.code,{children:`abort`})}),`
`,c.jsxs(t.p,{children:[`Aborts all currently active tracked request controllers (`,c.jsx(t.code,{children:`activeControllers`}),`) and pending reserved slot controllers (`,c.jsx(t.code,{children:`pendingSlotControllers`}),`) using snapshot iteration so controllers registered re-entrantly inside abort listeners are not affected.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: unknown`}),` — optional abort reason forwarded to each non-aborted `,c.jsx(t.code,{children:`AbortController`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — current `,c.jsx(t.code,{children:`AiChatLifecycle`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('User cancelled generation'))
`})}),`
`,c.jsx(t.h4,{id:`acquireslot`,children:c.jsx(t.code,{children:`acquireSlot`})}),`
`,c.jsxs(t.p,{children:[`Acquires an execution slot according to the configured `,c.jsx(t.code,{children:`concurrency`}),` policy:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — immediately resolves `,c.jsx(t.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — synchronously reserves a slot if no slot or active generation is in progress; otherwise resolves `,c.jsx(t.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — immediately aborts any active requests and pending slots with `,c.jsx(t.code,{children:`Error('Superseded by a newer chat request.')`}),`, reserves a fresh slot controller, and returns its `,c.jsx(t.code,{children:`AbortSignal`}),` as `,c.jsx(t.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — appends the turn to an internal FIFO promise chain, registers a slot-scoped abort controller so `,c.jsx(t.code,{children:`abort()`}),` also cancels queued turns, and resolves `,c.jsx(t.code,{children:`{ allowed: true, signal, release }`}),` once all earlier turns release their slots.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiChatTurnSlot>`}),` — slot authorization flag (`,c.jsx(t.code,{children:`allowed`}),`), optional slot-scoped `,c.jsx(t.code,{children:`signal`}),`, and an idempotent `,c.jsx(t.code,{children:`release()`}),` callback.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Execute turn
} finally {
  slot.release()
}
`})}),`
`,c.jsx(t.h4,{id:`createabortcontext`,children:c.jsx(t.code,{children:`createAbortContext`})}),`
`,c.jsxs(t.p,{children:[`Creates a linked `,c.jsx(t.code,{children:`AbortController`}),` via `,c.jsx(t.code,{children:`linkAbortSignals()`}),`, registers it in `,c.jsx(t.code,{children:`activeControllers`}),` (making `,c.jsx(t.code,{children:`isGenerating()`}),` return `,c.jsx(t.code,{children:`true`}),`), and returns a cleanup handle that detaches all source `,c.jsx(t.code,{children:`abort`}),` listeners and removes the controller from tracking.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — optional source abort signals (such as `,c.jsx(t.code,{children:`slot.signal`}),` and user-provided request signals) to link into the tracked controller.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiLinkedAbortController`}),` — object containing the tracked `,c.jsx(t.code,{children:`controller`}),` and an idempotent `,c.jsx(t.code,{children:`cleanup()`}),` callback.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

const lifecycle = new AiChatLifecycle('abort-previous')

async function runTurn(
  execute: (signal: AbortSignal) => Promise<void>,
  externalSignal?: AbortSignal
): Promise<void> {
  const slot = await lifecycle.acquireSlot()

  if (!slot.allowed) {
    return
  }

  try {
    const abortContext = lifecycle.createAbortContext([slot.signal, externalSignal])
    lifecycle.setStatus('loading', (status) => {
      console.log('Status changed:', status)
    })

    try {
      await execute(abortContext.controller.signal)
    } finally {
      abortContext.cleanup()
      if (!lifecycle.isGenerating()) {
        lifecycle.setStatus('idle')
      }
    }
  } finally {
    slot.release()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`allowed: boolean`}),` — Whether the turn is permitted to proceed under the active concurrency policy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signal?: AbortSignal`}),` — Optional slot-scoped abort signal (provided in `,c.jsx(t.code,{children:`'abort-previous'`}),` mode) aborted if a newer turn supersedes this slot before execution starts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`release: () => void`}),` — Idempotent callback releasing the acquired slot and advancing queued turns.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Lifecycle states of an `,c.jsx(t.code,{children:`AiChat`}),` session.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — Rejects overlapping turns with `,c.jsx(t.code,{children:`{ allowed: false }`}),` while a slot or generation is active (default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — Cancels active and pending turns and lets the newest turn proceed immediately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — Serializes overlapping turns strictly in FIFO order; calling `,c.jsx(t.code,{children:`abort()`}),` cancels the currently active request while queued turns advance once the active slot releases.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — Permits overlapping turns to execute concurrently without restriction.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Tracked abort controller cancelled when `,c.jsx(t.code,{children:`lifecycle.abort()`}),` is invoked or any linked source signal aborts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Idempotent callback that detaches source signal listeners and unregisters `,c.jsx(t.code,{children:`controller`}),` from `,c.jsx(t.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};