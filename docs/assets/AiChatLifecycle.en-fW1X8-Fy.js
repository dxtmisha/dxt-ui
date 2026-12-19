import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiChatLifecycle - Chat Turn Lifecycle Manager`}),`
`,c.jsx(n.h1,{id:`aichatlifecycle-class`,children:`AiChatLifecycle Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiChatLifecycle`}),` class manages generation lifecycle state for `,c.jsx(n.code,{children:`AiChat`}),`, including turn status tracking (`,c.jsx(n.code,{children:`status`}),`), overlapping request concurrency control (`,c.jsx(n.code,{children:`concurrency`}),`), synchronous slot reservation, sequential FIFO promise queuing, and centralized `,c.jsx(n.code,{children:`AbortController`}),` orchestration.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Race-Free Concurrency Policies`}),` — enforces `,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, and `,c.jsx(n.code,{children:`'allow'`}),` policies synchronously at slot acquisition time (`,c.jsx(n.code,{children:`activeSlots`}),` and `,c.jsx(n.code,{children:`pendingSlotControllers`}),`), preventing same-tick microtask races.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Abort Orchestration`}),` — tracks both active request controllers and pending reserved slot controllers, cancelling all of them safely via snapshot iteration in `,c.jsx(n.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Leak-Free Abort Signal Linking`}),` — delegates signal composition to `,c.jsx(n.code,{children:`linkAbortSignals()`}),` inside `,c.jsx(n.code,{children:`createAbortContext()`}),` and exposes an idempotent `,c.jsx(n.code,{children:`cleanup()`}),` callback to detach listeners and release controller references.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Status Change Deduplication & Fluent API`}),` — emits `,c.jsx(n.code,{children:`onStatusChange`}),` strictly when `,c.jsx(n.code,{children:`status`}),` transitions to a new value; setters and `,c.jsx(n.code,{children:`abort()`}),` return `,c.jsx(n.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Instance Isolation`}),` — relies exclusively on standard Web/Node `,c.jsx(n.code,{children:`AbortController`}),` and per-instance state with zero DOM dependencies or shared globals.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — initial concurrency policy controlling overlapping chat turns (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, or `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state--configuration`,children:`State & Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when at least one active request controller is currently registered via `,c.jsx(n.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Returns the active concurrency policy for overlapping chat turns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Returns the current chat lifecycle status (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),`, or `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Updates the concurrency policy for subsequent `,c.jsx(n.code,{children:`acquireSlot()`}),` calls and returns `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Updates the lifecycle status, invokes `,c.jsx(n.code,{children:`onStatusChange(status)`}),` only if the value actually changed, and returns `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`concurrency--abort-orchestration`,children:`Concurrency & Abort Orchestration`}),`
`,c.jsx(n.h4,{id:`abort`,children:c.jsx(n.code,{children:`abort`})}),`
`,c.jsxs(n.p,{children:[`Aborts all currently active tracked request controllers (`,c.jsx(n.code,{children:`activeControllers`}),`) and pending reserved slot controllers (`,c.jsx(n.code,{children:`pendingSlotControllers`}),`) using snapshot iteration so controllers registered re-entrantly inside abort listeners are not affected.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: unknown`}),` — optional abort reason forwarded to each non-aborted `,c.jsx(n.code,{children:`AbortController`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — current `,c.jsx(n.code,{children:`AiChatLifecycle`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('User cancelled generation'))
`})}),`
`,c.jsx(n.h4,{id:`acquireslot`,children:c.jsx(n.code,{children:`acquireSlot`})}),`
`,c.jsxs(n.p,{children:[`Acquires an execution slot according to the configured `,c.jsx(n.code,{children:`concurrency`}),` policy:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — immediately resolves `,c.jsx(n.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — synchronously reserves a slot if no slot or active generation is in progress; otherwise resolves `,c.jsx(n.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — immediately aborts any active requests and pending slots with `,c.jsx(n.code,{children:`Error('Superseded by a newer chat request.')`}),`, reserves a fresh slot controller, and returns its `,c.jsx(n.code,{children:`AbortSignal`}),` as `,c.jsx(n.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — appends the turn to an internal FIFO promise chain, registers a slot-scoped abort controller so `,c.jsx(n.code,{children:`abort()`}),` also cancels queued turns, and resolves `,c.jsx(n.code,{children:`{ allowed: true, signal, release }`}),` once all earlier turns release their slots.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiChatTurnSlot>`}),` — slot authorization flag (`,c.jsx(n.code,{children:`allowed`}),`), optional slot-scoped `,c.jsx(n.code,{children:`signal`}),`, and an idempotent `,c.jsx(n.code,{children:`release()`}),` callback.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Execute turn
} finally {
  slot.release()
}
`})}),`
`,c.jsx(n.h4,{id:`createabortcontext`,children:c.jsx(n.code,{children:`createAbortContext`})}),`
`,c.jsxs(n.p,{children:[`Creates a linked `,c.jsx(n.code,{children:`AbortController`}),` via `,c.jsx(n.code,{children:`linkAbortSignals()`}),`, registers it in `,c.jsx(n.code,{children:`activeControllers`}),` (making `,c.jsx(n.code,{children:`isGenerating()`}),` return `,c.jsx(n.code,{children:`true`}),`), and returns a cleanup handle that detaches all source `,c.jsx(n.code,{children:`abort`}),` listeners and removes the controller from tracking.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — optional source abort signals (such as `,c.jsx(n.code,{children:`slot.signal`}),` and user-provided request signals) to link into the tracked controller.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiLinkedAbortController`}),` — object containing the tracked `,c.jsx(n.code,{children:`controller`}),` and an idempotent `,c.jsx(n.code,{children:`cleanup()`}),` callback.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — Whether the turn is permitted to proceed under the active concurrency policy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signal?: AbortSignal`}),` — Optional slot-scoped abort signal (provided in `,c.jsx(n.code,{children:`'abort-previous'`}),` mode) aborted if a newer turn supersedes this slot before execution starts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`release: () => void`}),` — Idempotent callback releasing the acquired slot and advancing queued turns.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Lifecycle states of an `,c.jsx(n.code,{children:`AiChat`}),` session.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — Rejects overlapping turns with `,c.jsx(n.code,{children:`{ allowed: false }`}),` while a slot or generation is active (default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — Cancels active and pending turns and lets the newest turn proceed immediately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — Serializes overlapping turns strictly in FIFO order; calling `,c.jsx(n.code,{children:`abort()`}),` cancels the currently active request while queued turns advance once the active slot releases.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — Permits overlapping turns to execute concurrently without restriction.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Tracked abort controller cancelled when `,c.jsx(n.code,{children:`lifecycle.abort()`}),` is invoked or any linked source signal aborts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Idempotent callback that detaches source signal listeners and unregisters `,c.jsx(n.code,{children:`controller`}),` from `,c.jsx(n.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};