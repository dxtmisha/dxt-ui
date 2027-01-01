import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(t.h1,{id:`designlifecycledelayabstract-class`,children:`DesignLifecycleDelayAbstract Class`}),`
`,c.jsxs(t.p,{children:[`Abstract lifecycle dependency class extending `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` with named `,c.jsx(t.code,{children:`setTimeout`}),` delay management. It stores active timeout handles lazily in a `,c.jsx(t.code,{children:`Map`}),` keyed by identifier (defaulting to `,c.jsx(t.code,{children:`'default'`}),` for single-timer usage), automatically cancels prior timers under the same key, removes handles before invoking callbacks, and clears all pending timers on unmount via `,c.jsx(t.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Inherits `,c.jsx(t.code,{children:`DesignLifecycleAbstract`})]}),` — retains all lifecycle hooks (`,c.jsx(t.code,{children:`onMounted`}),`, `,c.jsx(t.code,{children:`onUnmounted`}),`), `,c.jsx(t.code,{children:`setScope()`}),`, watcher, animation frame, and lazy event helpers.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lazy `,c.jsx(t.code,{children:`Map`}),` storage`]}),` — `,c.jsx(t.code,{children:`timeoutStops`}),` stays `,c.jsx(t.code,{children:`undefined`}),` until a timer starts and resets to `,c.jsx(t.code,{children:`undefined`}),` once empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single & multi-timer support`}),` — defaults to `,c.jsx(t.code,{children:`'default'`}),` when no timer name is passed, or manages multiple independent timers by string identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Overlap prevention`}),` — calling `,c.jsx(t.code,{children:`startTimeout()`}),` with an active key automatically cancels the previous timer under that key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic unmount cleanup`}),` — overrides `,c.jsx(t.code,{children:`stopAll()`}),` to clear all pending timeouts alongside watchers, animation frames, and events.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Extend this abstract class; do not instantiate it directly.`}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Subclasses start delayed callbacks via `,c.jsx(t.code,{children:`startTimeout(callback, delay, name)`}),` and check active status via `,c.jsx(t.code,{children:`hasTimeout(name)`}),`. When `,c.jsx(t.code,{children:`name`}),` is omitted, `,c.jsx(t.code,{children:`'default'`}),` is used. Calling `,c.jsx(t.code,{children:`startTimeout()`}),` cancels any existing timer stored under the same `,c.jsx(t.code,{children:`name`}),` before scheduling the new `,c.jsx(t.code,{children:`setTimeout`}),`. Right before executing `,c.jsx(t.code,{children:`callback`}),`, the handle is removed from `,c.jsx(t.code,{children:`timeoutStops`}),` so re-entrant `,c.jsx(t.code,{children:`startTimeout()`}),` calls inside the callback work cleanly. `,c.jsx(t.code,{children:`stopTimeout(...names)`}),` cancels and removes the specified timers (or `,c.jsx(t.code,{children:`'default'`}),` when called without arguments), while `,c.jsx(t.code,{children:`stopTimeoutAll()`}),` clears all active timers. Because `,c.jsx(t.code,{children:`DesignLifecycleDelayAbstract`}),` overrides `,c.jsx(t.code,{children:`stopAll()`}),`, `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` automatically cancels all pending timeouts on `,c.jsx(t.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

class DelayDependency extends DesignLifecycleDelayAbstract {
  startShow(callback: () => void): void {
    this.startTimeout(callback, 240, 'show')
  }

  startDefault(callback: () => void): void {
    this.startTimeout(callback, 500)
  }

  isDefaultActive(): boolean {
    return this.hasTimeout()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Stops and clears all registered watchers, animation frames, event instances, and pending delay timeouts (automatically called by `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeout(...names: string[]): this`}),` — Stops and removes active timeout timers by one or more identifiers; stops the `,c.jsx(t.code,{children:`'default'`}),` timeout when no identifiers are provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopTimeoutAll(): this`}),` — Stops and clears all active timeout timers immediately.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTimeout(name?: string): boolean`}),` — Checks whether a timeout timer with the given identifier (`,c.jsx(t.code,{children:`'default'`}),` by default) is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Removes a tracked timeout handle from the map when it matches the active handle and resets the map to `,c.jsx(t.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Schedules a `,c.jsx(t.code,{children:`setTimeout`}),` callback under `,c.jsx(t.code,{children:`name`}),` (`,c.jsx(t.code,{children:`'default'`}),` by default) with `,c.jsx(t.code,{children:`delay`}),` (`,c.jsx(t.code,{children:`0`}),` by default), canceling any prior timer under the same key and removing the handle before invoking `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};