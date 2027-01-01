import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/DesignLifecycleAbstract`}),`
`,c.jsx(t.h1,{id:`designlifecycleabstract-class`,children:`DesignLifecycleAbstract Class`}),`
`,c.jsxs(t.p,{children:[`Abstract marker class for dependencies with synchronous component lifecycle callbacks. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` invokes these callbacks only on instances derived from this class. It also provides Vue `,c.jsx(t.code,{children:`EffectScope`}),` binding (`,c.jsx(t.code,{children:`public setScope`}),`), lazy watcher management (`,c.jsx(t.code,{children:`protected registerWatch`}),`, `,c.jsx(t.code,{children:`public stopWatch`}),`), SSR-safe animation frame management (`,c.jsx(t.code,{children:`protected registerAnimationFrame`}),`, `,c.jsx(t.code,{children:`protected startAnimationFrame`}),`, `,c.jsx(t.code,{children:`public stopAnimationFrame`}),`), lazy event item management (`,c.jsx(t.code,{children:`protected hasEventItem`}),`, `,c.jsx(t.code,{children:`protected getEventItem`}),`, `,c.jsx(t.code,{children:`protected registerEventItem`}),`, `,c.jsx(t.code,{children:`protected startEventItem`}),`, `,c.jsx(t.code,{children:`protected resetEventItem`}),`, `,c.jsx(t.code,{children:`protected removeEventItem`}),`, `,c.jsx(t.code,{children:`public stopEventAll`}),`, `,c.jsx(t.code,{children:`public stopEventItem`}),`), and unified cleanup (`,c.jsx(t.code,{children:`public stopAll`}),`) with zero allocation when unused.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional callbacks`}),` — either `,c.jsx(t.code,{children:`onMounted`}),` or `,c.jsx(t.code,{children:`onUnmounted`}),` may be omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bound effect scope`}),` — attach an owning Vue `,c.jsx(t.code,{children:`EffectScope`}),` via `,c.jsx(t.code,{children:`setScope()`}),` (done automatically by `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`) so lazily instantiated event factories run inside that scope even from asynchronous callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-in watcher helpers`}),` — register Vue `,c.jsx(t.code,{children:`WatchStopHandle`}),` callbacks via `,c.jsx(t.code,{children:`registerWatch()`}),` and dispose them via `,c.jsx(t.code,{children:`stopWatch()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-in animation frame helpers`}),` — schedule coalesced frames via `,c.jsx(t.code,{children:`startAnimationFrame()`}),`, register manual IDs via `,c.jsx(t.code,{children:`registerAnimationFrame()`}),`, and cancel them via `,c.jsx(t.code,{children:`stopAnimationFrame()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Built-in lazy event helpers`}),` — register `,c.jsx(t.code,{children:`EventItem`}),` / `,c.jsx(t.code,{children:`EventRef`}),` factories by identifier via `,c.jsx(t.code,{children:`registerEventItem()`}),`, retrieve and cache instances on demand via `,c.jsx(t.code,{children:`getEventItem()`}),`, toggle them via `,c.jsx(t.code,{children:`startEventItem()`}),` / `,c.jsx(t.code,{children:`stopEventItem()`}),` (targeting all entries when no names are passed), reset cached `,c.jsx(t.code,{children:`item`}),` instances via `,c.jsx(t.code,{children:`resetEventItem()`}),`, remove entries via `,c.jsx(t.code,{children:`removeEventItem()`}),`, and clear all via `,c.jsx(t.code,{children:`stopEventAll()`}),` (auto-called on unmount).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronous contract`}),` — lifecycle callbacks return `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit invocation`}),` — constructing a dependency does not run callbacks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Extend this abstract class; do not instantiate it directly.`}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Subclasses supply optional readonly `,c.jsx(t.code,{children:`onMounted?: (scope?: EffectScope) => void`}),` and `,c.jsx(t.code,{children:`onUnmounted?: (scope?: EffectScope) => void`}),` properties receiving the active Vue `,c.jsx(t.code,{children:`EffectScope`}),`. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` automatically binds its captured scope via `,c.jsx(t.code,{children:`setScope()`}),` during dependency initialization. Subclasses managing watchers, animation frames, or event listeners can register them via `,c.jsx(t.code,{children:`registerWatch(...)`}),`, `,c.jsx(t.code,{children:`registerAnimationFrame(...)`}),`, `,c.jsx(t.code,{children:`startAnimationFrame(...)`}),`, or `,c.jsx(t.code,{children:`registerEventItem(...)`}),`. Event factories registered with `,c.jsx(t.code,{children:`registerEventItem()`}),` are stored without invoking them until `,c.jsx(t.code,{children:`getEventItem()`}),` or `,c.jsx(t.code,{children:`startEventItem()`}),` is called (or `,c.jsx(t.code,{children:`isStart = true`}),`), and duplicate keys are skipped without overwriting existing entries. When a scope is bound via `,c.jsx(t.code,{children:`setScope()`}),`, `,c.jsx(t.code,{children:`getEventItem()`}),` executes the factory inside `,c.jsx(t.code,{children:`scope.run(...)`}),` while active and skips instantiation (returning `,c.jsx(t.code,{children:`undefined`}),`) if the scope has stopped. Calling `,c.jsx(t.code,{children:`startEventItem()`}),`, `,c.jsx(t.code,{children:`stopEventItem()`}),`, `,c.jsx(t.code,{children:`resetEventItem()`}),`, or `,c.jsx(t.code,{children:`removeEventItem()`}),` without arguments applies the operation to all registered event entries. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` automatically calls `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),`, and `,c.jsx(t.code,{children:`stopEventAll()`}),`) on every `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` instance during `,c.jsx(t.code,{children:`onUnmounted`}),` cleanup (before invoking `,c.jsx(t.code,{children:`onUnmounted`}),`, even if `,c.jsx(t.code,{children:`onUnmounted`}),` is omitted).`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { DesignLifecycleAbstract, EventRef } from '@dxtmisha/functional'

class Dependency extends DesignLifecycleAbstract {
  readonly element = ref<HTMLElement>()

  override readonly onMounted = (): void => {
    this.stopWatch()
    this
      .registerEventItem('resize', () => new EventRef(this.element, undefined, 'resize', () => {
        this.startAnimationFrame(() => {})
      }))
      .startEventItem()
    this.registerWatch(watch(this.element, () => this.startEventItem()))
  }
}
`})}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted: ((scope?: EffectScope) => void) | undefined`}),` — Optional synchronous mount callback receiving the active Vue effect scope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: ((scope?: EffectScope) => void) | undefined`}),` — Optional synchronous cleanup callback receiving the Vue effect scope.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setScope(scope?: EffectScope): this`}),` — Sets the Vue `,c.jsx(t.code,{children:`EffectScope`}),` associated with this instance so lazily created event items run inside it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Stops and clears all registered watchers, animation frames, and event instances immediately (automatically called by `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAnimationFrame(): this`}),` — Cancels and clears all registered animation frames immediately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventAll(): this`}),` — Stops all instantiated event instances and clears all registered event entries immediately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventItem(...names: string[]): this`}),` — Stops already-instantiated event instances by one or more identifiers without removing them from the map; stops all instantiated events when no identifiers are provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Stops and clears all registered watchers immediately.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEventItem(name: string): boolean`}),` — Checks whether an event entry with the given identifier has been registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string): EventItem<E, O, D> | undefined`}),` — Returns the event instance for `,c.jsx(t.code,{children:`name`}),`, lazily invoking and caching its factory on first access (inside the bound active `,c.jsx(t.code,{children:`EffectScope`}),` when set; skips instantiation and returns `,c.jsx(t.code,{children:`undefined`}),` if the bound scope is inactive or `,c.jsx(t.code,{children:`name`}),` is not registered).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeAnimationFrame(frame?: number): void`}),` — Removes a completed animation frame ID from the active tracking list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeEventItem(...names: string[]): this`}),` — Stops (if instantiated) and removes registered event entries from the map by one or more identifiers; removes all entries when no identifiers are provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetEventItem(...names: string[]): this`}),` — Stops and clears cached event instances (`,c.jsx(t.code,{children:`item`}),`) while keeping their registered factories for future lazy re-creation; resets all entries when no identifiers are provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerAnimationFrame(...frames: (number | undefined)[]): this`}),` — Registers one or more numeric animation frame IDs for managed cancellation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string, callback: () => EventItem<E, O, D>, isStart?: boolean): this`}),` — Registers a lazy `,c.jsx(t.code,{children:`EventItem`}),` (or `,c.jsx(t.code,{children:`EventRef`}),`) factory under `,c.jsx(t.code,{children:`name`}),` if no entry exists for that identifier, instantiates and starts it immediately when `,c.jsx(t.code,{children:`isStart`}),` is `,c.jsx(t.code,{children:`true`}),`, and returns `,c.jsx(t.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWatch(...stops: (WatchStopHandle | undefined)[]): this`}),` — Registers one or more watcher stop handles for managed cleanup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startAnimationFrame(callback: FrameRequestCallback, isSsr?: boolean): this`}),` — Cancels any previously registered pending frames and schedules a new SSR-safe `,c.jsx(t.code,{children:`requestAnimationFrame`}),` callback; when `,c.jsx(t.code,{children:`isSsr`}),` is `,c.jsx(t.code,{children:`true`}),`, invokes `,c.jsx(t.code,{children:`callback(0)`}),` immediately in SSR environments.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startEventItem(...names: string[]): this`}),` — Starts registered event instances by one or more identifiers, lazily instantiating them if needed; starts all registered entries when no identifiers are provided.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`designlifecycleeventitem`,children:`DesignLifecycleEventItem`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => EventItem<E, O, D>`}),` — Factory function creating the event instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: EventItem<E, O, D>`}),` — Lazily instantiated and cached event item.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};