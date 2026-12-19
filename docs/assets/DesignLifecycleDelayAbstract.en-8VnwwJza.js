import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DesignLifecycleDelayAbstract`}),`
`,c.jsx(n.h1,{id:`designlifecycledelayabstract-class`,children:`DesignLifecycleDelayAbstract Class`}),`
`,c.jsxs(n.p,{children:[`Abstract lifecycle dependency class extending `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` with named `,c.jsx(n.code,{children:`setTimeout`}),` delay management. It stores active timeout handles lazily in a `,c.jsx(n.code,{children:`Map`}),` keyed by identifier (defaulting to `,c.jsx(n.code,{children:`'default'`}),` for single-timer usage), automatically cancels prior timers under the same key, removes handles before invoking callbacks, and clears all pending timers on unmount via `,c.jsx(n.code,{children:`stopAll()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Inherits `,c.jsx(n.code,{children:`DesignLifecycleAbstract`})]}),` — retains all lifecycle hooks (`,c.jsx(n.code,{children:`onMounted`}),`, `,c.jsx(n.code,{children:`onUnmounted`}),`), `,c.jsx(n.code,{children:`setScope()`}),`, watcher, animation frame, and lazy event helpers.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lazy `,c.jsx(n.code,{children:`Map`}),` storage`]}),` — `,c.jsx(n.code,{children:`timeoutStops`}),` stays `,c.jsx(n.code,{children:`undefined`}),` until a timer starts and resets to `,c.jsx(n.code,{children:`undefined`}),` once empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single & multi-timer support`}),` — defaults to `,c.jsx(n.code,{children:`'default'`}),` when no timer name is passed, or manages multiple independent timers by string identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Overlap prevention`}),` — calling `,c.jsx(n.code,{children:`startTimeout()`}),` with an active key automatically cancels the previous timer under that key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic unmount cleanup`}),` — overrides `,c.jsx(n.code,{children:`stopAll()`}),` to clear all pending timeouts alongside watchers, animation frames, and events.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Extend this abstract class; do not instantiate it directly.`}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Subclasses start delayed callbacks via `,c.jsx(n.code,{children:`startTimeout(callback, delay, name)`}),` and check active status via `,c.jsx(n.code,{children:`hasTimeout(name)`}),`. When `,c.jsx(n.code,{children:`name`}),` is omitted, `,c.jsx(n.code,{children:`'default'`}),` is used. Calling `,c.jsx(n.code,{children:`startTimeout()`}),` cancels any existing timer stored under the same `,c.jsx(n.code,{children:`name`}),` before scheduling the new `,c.jsx(n.code,{children:`setTimeout`}),`. Right before executing `,c.jsx(n.code,{children:`callback`}),`, the handle is removed from `,c.jsx(n.code,{children:`timeoutStops`}),` so re-entrant `,c.jsx(n.code,{children:`startTimeout()`}),` calls inside the callback work cleanly. `,c.jsx(n.code,{children:`stopTimeout(...names)`}),` cancels and removes the specified timers (or `,c.jsx(n.code,{children:`'default'`}),` when called without arguments), while `,c.jsx(n.code,{children:`stopTimeoutAll()`}),` clears all active timers. Because `,c.jsx(n.code,{children:`DesignLifecycleDelayAbstract`}),` overrides `,c.jsx(n.code,{children:`stopAll()`}),`, `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` automatically cancels all pending timeouts on `,c.jsx(n.code,{children:`onUnmounted`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAll(): this`}),` — Stops and clears all registered watchers, animation frames, event instances, and pending delay timeouts (automatically called by `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeout(...names: string[]): this`}),` — Stops and removes active timeout timers by one or more identifiers; stops the `,c.jsx(n.code,{children:`'default'`}),` timeout when no identifiers are provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopTimeoutAll(): this`}),` — Stops and clears all active timeout timers immediately.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTimeout(name?: string): boolean`}),` — Checks whether a timeout timer with the given identifier (`,c.jsx(n.code,{children:`'default'`}),` by default) is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeTimeout(name: string, timeoutId: ReturnType<typeof setTimeout>): void`}),` — Removes a tracked timeout handle from the map when it matches the active handle and resets the map to `,c.jsx(n.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startTimeout(callback: () => void, delay?: number, name?: string): this`}),` — Schedules a `,c.jsx(n.code,{children:`setTimeout`}),` callback under `,c.jsx(n.code,{children:`name`}),` (`,c.jsx(n.code,{children:`'default'`}),` by default) with `,c.jsx(n.code,{children:`delay`}),` (`,c.jsx(n.code,{children:`0`}),` by default), canceling any prior timer under the same key and removing the handle before invoking `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};