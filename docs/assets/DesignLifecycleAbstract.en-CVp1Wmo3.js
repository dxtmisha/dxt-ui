import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/DesignLifecycleAbstract`}),`
`,c.jsx(n.h1,{id:`designlifecycleabstract-class`,children:`DesignLifecycleAbstract Class`}),`
`,c.jsxs(n.p,{children:[`Abstract marker class for dependencies with synchronous component lifecycle callbacks. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` invokes these callbacks only on instances derived from this class. It also provides Vue `,c.jsx(n.code,{children:`EffectScope`}),` binding (`,c.jsx(n.code,{children:`public setScope`}),`), lazy watcher management (`,c.jsx(n.code,{children:`protected registerWatch`}),`, `,c.jsx(n.code,{children:`public stopWatch`}),`), SSR-safe animation frame management (`,c.jsx(n.code,{children:`protected registerAnimationFrame`}),`, `,c.jsx(n.code,{children:`protected startAnimationFrame`}),`, `,c.jsx(n.code,{children:`public stopAnimationFrame`}),`), lazy event item management (`,c.jsx(n.code,{children:`protected hasEventItem`}),`, `,c.jsx(n.code,{children:`protected getEventItem`}),`, `,c.jsx(n.code,{children:`protected registerEventItem`}),`, `,c.jsx(n.code,{children:`protected startEventItem`}),`, `,c.jsx(n.code,{children:`protected resetEventItem`}),`, `,c.jsx(n.code,{children:`protected removeEventItem`}),`, `,c.jsx(n.code,{children:`public stopEventAll`}),`, `,c.jsx(n.code,{children:`public stopEventItem`}),`), and unified cleanup (`,c.jsx(n.code,{children:`public stopAll`}),`) with zero allocation when unused.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Optional callbacks`}),` — either `,c.jsx(n.code,{children:`onMounted`}),` or `,c.jsx(n.code,{children:`onUnmounted`}),` may be omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bound effect scope`}),` — attach an owning Vue `,c.jsx(n.code,{children:`EffectScope`}),` via `,c.jsx(n.code,{children:`setScope()`}),` (done automatically by `,c.jsx(n.code,{children:`DesignLogicAbstract`}),`) so lazily instantiated event factories run inside that scope even from asynchronous callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-in watcher helpers`}),` — register Vue `,c.jsx(n.code,{children:`WatchStopHandle`}),` callbacks via `,c.jsx(n.code,{children:`registerWatch()`}),` and dispose them via `,c.jsx(n.code,{children:`stopWatch()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-in animation frame helpers`}),` — schedule coalesced frames via `,c.jsx(n.code,{children:`startAnimationFrame()`}),`, register manual IDs via `,c.jsx(n.code,{children:`registerAnimationFrame()`}),`, and cancel them via `,c.jsx(n.code,{children:`stopAnimationFrame()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Built-in lazy event helpers`}),` — register `,c.jsx(n.code,{children:`EventItem`}),` / `,c.jsx(n.code,{children:`EventRef`}),` factories by identifier via `,c.jsx(n.code,{children:`registerEventItem()`}),`, retrieve and cache instances on demand via `,c.jsx(n.code,{children:`getEventItem()`}),`, toggle them via `,c.jsx(n.code,{children:`startEventItem()`}),` / `,c.jsx(n.code,{children:`stopEventItem()`}),` (targeting all entries when no names are passed), reset cached `,c.jsx(n.code,{children:`item`}),` instances via `,c.jsx(n.code,{children:`resetEventItem()`}),`, remove entries via `,c.jsx(n.code,{children:`removeEventItem()`}),`, and clear all via `,c.jsx(n.code,{children:`stopEventAll()`}),` (auto-called on unmount).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronous contract`}),` — lifecycle callbacks return `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit invocation`}),` — constructing a dependency does not run callbacks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Extend this abstract class; do not instantiate it directly.`}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Subclasses supply optional readonly `,c.jsx(n.code,{children:`onMounted?: (scope?: EffectScope) => void`}),` and `,c.jsx(n.code,{children:`onUnmounted?: (scope?: EffectScope) => void`}),` properties receiving the active Vue `,c.jsx(n.code,{children:`EffectScope`}),`. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` automatically binds its captured scope via `,c.jsx(n.code,{children:`setScope()`}),` during dependency initialization. Subclasses managing watchers, animation frames, or event listeners can register them via `,c.jsx(n.code,{children:`registerWatch(...)`}),`, `,c.jsx(n.code,{children:`registerAnimationFrame(...)`}),`, `,c.jsx(n.code,{children:`startAnimationFrame(...)`}),`, or `,c.jsx(n.code,{children:`registerEventItem(...)`}),`. Event factories registered with `,c.jsx(n.code,{children:`registerEventItem()`}),` are stored without invoking them until `,c.jsx(n.code,{children:`getEventItem()`}),` or `,c.jsx(n.code,{children:`startEventItem()`}),` is called (or `,c.jsx(n.code,{children:`isStart = true`}),`), and duplicate keys are skipped without overwriting existing entries. When a scope is bound via `,c.jsx(n.code,{children:`setScope()`}),`, `,c.jsx(n.code,{children:`getEventItem()`}),` executes the factory inside `,c.jsx(n.code,{children:`scope.run(...)`}),` while active and skips instantiation (returning `,c.jsx(n.code,{children:`undefined`}),`) if the scope has stopped. Calling `,c.jsx(n.code,{children:`startEventItem()`}),`, `,c.jsx(n.code,{children:`stopEventItem()`}),`, `,c.jsx(n.code,{children:`resetEventItem()`}),`, or `,c.jsx(n.code,{children:`removeEventItem()`}),` without arguments applies the operation to all registered event entries. `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` automatically calls `,c.jsx(n.code,{children:`stopAll()`}),` (`,c.jsx(n.code,{children:`stopWatch()`}),`, `,c.jsx(n.code,{children:`stopAnimationFrame()`}),`, and `,c.jsx(n.code,{children:`stopEventAll()`}),`) on every `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` instance during `,c.jsx(n.code,{children:`onUnmounted`}),` cleanup (before invoking `,c.jsx(n.code,{children:`onUnmounted`}),`, even if `,c.jsx(n.code,{children:`onUnmounted`}),` is omitted).`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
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
`,c.jsx(n.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted: ((scope?: EffectScope) => void) | undefined`}),` — Optional synchronous mount callback receiving the active Vue effect scope.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted: ((scope?: EffectScope) => void) | undefined`}),` — Optional synchronous cleanup callback receiving the Vue effect scope.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setScope(scope?: EffectScope): this`}),` — Sets the Vue `,c.jsx(n.code,{children:`EffectScope`}),` associated with this instance so lazily created event items run inside it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAll(): this`}),` — Stops and clears all registered watchers, animation frames, and event instances immediately (automatically called by `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` on unmount).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopAnimationFrame(): this`}),` — Cancels and clears all registered animation frames immediately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopEventAll(): this`}),` — Stops all instantiated event instances and clears all registered event entries immediately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopEventItem(...names: string[]): this`}),` — Stops already-instantiated event instances by one or more identifiers without removing them from the map; stops all instantiated events when no identifiers are provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Stops and clears all registered watchers immediately.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEventItem(name: string): boolean`}),` — Checks whether an event entry with the given identifier has been registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string): EventItem<E, O, D> | undefined`}),` — Returns the event instance for `,c.jsx(n.code,{children:`name`}),`, lazily invoking and caching its factory on first access (inside the bound active `,c.jsx(n.code,{children:`EffectScope`}),` when set; skips instantiation and returns `,c.jsx(n.code,{children:`undefined`}),` if the bound scope is inactive or `,c.jsx(n.code,{children:`name`}),` is not registered).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeAnimationFrame(frame?: number): void`}),` — Removes a completed animation frame ID from the active tracking list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeEventItem(...names: string[]): this`}),` — Stops (if instantiated) and removes registered event entries from the map by one or more identifiers; removes all entries when no identifiers are provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetEventItem(...names: string[]): this`}),` — Stops and clears cached event instances (`,c.jsx(n.code,{children:`item`}),`) while keeping their registered factories for future lazy re-creation; resets all entries when no identifiers are provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerAnimationFrame(...frames: (number | undefined)[]): this`}),` — Registers one or more numeric animation frame IDs for managed cancellation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string, callback: () => EventItem<E, O, D>, isStart?: boolean): this`}),` — Registers a lazy `,c.jsx(n.code,{children:`EventItem`}),` (or `,c.jsx(n.code,{children:`EventRef`}),`) factory under `,c.jsx(n.code,{children:`name`}),` if no entry exists for that identifier, instantiates and starts it immediately when `,c.jsx(n.code,{children:`isStart`}),` is `,c.jsx(n.code,{children:`true`}),`, and returns `,c.jsx(n.code,{children:`this`}),` for chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`registerWatch(...stops: (WatchStopHandle | undefined)[]): this`}),` — Registers one or more watcher stop handles for managed cleanup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startAnimationFrame(callback: FrameRequestCallback, isSsr?: boolean): this`}),` — Cancels any previously registered pending frames and schedules a new SSR-safe `,c.jsx(n.code,{children:`requestAnimationFrame`}),` callback; when `,c.jsx(n.code,{children:`isSsr`}),` is `,c.jsx(n.code,{children:`true`}),`, invokes `,c.jsx(n.code,{children:`callback(0)`}),` immediately in SSR environments.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`startEventItem(...names: string[]): this`}),` — Starts registered event instances by one or more identifiers, lazily instantiating them if needed; starts all registered entries when no identifiers are provided.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`designlifecycleeventitem`,children:`DesignLifecycleEventItem`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => EventItem<E, O, D>`}),` — Factory function creating the event instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: EventItem<E, O, D>`}),` — Lazily instantiated and cached event item.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};