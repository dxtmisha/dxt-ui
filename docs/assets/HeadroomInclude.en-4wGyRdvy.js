import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/HeadroomInclude - Headroom Lifecycle & Scroll Orchestrator`}),`
`,c.jsx(t.h1,{id:`headroominclude-class`,children:`HeadroomInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`HeadroomInclude`}),` class is a `,c.jsx(t.strong,{children:`Lifecycle Logic Include Class`}),` (extending `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`) in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` used by the `,c.jsx(t.code,{children:`Headroom`}),` component constructor to orchestrate scroll listening via `,c.jsx(t.code,{children:`EventItem`}),`, reactive scroll and offset calculations via `,c.jsx(t.code,{children:`HeadroomCalculation`}),`, DOM attribute and CSS custom property synchronization via `,c.jsx(t.code,{children:`HeadroomElement`}),`, and `,c.jsx(t.code,{children:`headroomScroll`}),` / `,c.jsx(t.code,{children:`headroomSticky`}),` event emissions.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Activation Predicate`}),` — `,c.jsx(t.code,{children:`HeadroomInclude.is(props)`}),` determines whether headroom tracking is needed (`,c.jsx(t.code,{children:`disappears`}),` enabled or finite positive `,c.jsx(t.code,{children:`transformThreshold`}),`), allowing `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` to skip instantiation completely for static sticky headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Lifecycle Management`}),` — constructor runs with zero side effects; `,c.jsx(t.code,{children:`onMounted()`}),` registers reactive Vue watchers and starts passive scroll tracking, while `,c.jsx(t.code,{children:`onUnmounted()`}),` stops all watchers and detaches scroll listeners cleanly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Passive Managed Scroll Listener`}),` — binds `,c.jsx(t.code,{children:`{ passive: true }`}),` scroll listeners via `,c.jsx(t.code,{children:`EventItem`}),`, reusing the active listener when `,c.jsx(t.code,{children:`disappears`}),` or `,c.jsx(t.code,{children:`transformThreshold`}),` changes on the same scroll target and cleanly switching targets when `,c.jsx(t.code,{children:`scrollElement`}),` changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pre-Scrolled Page Synchronization`}),` — synchronizes initial scroll state via `,c.jsx(t.code,{children:`calculation.updateValue()`}),` followed by `,c.jsx(t.code,{children:`update()`}),` so headers mounted on an already-scrolled page reflect sticky state without falsely hiding on mount.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Complete DOM State Cleanup`}),` — disabling headroom stops listening, resets `,c.jsx(t.code,{children:`HeadroomCalculation`}),`, and synchronizes `,c.jsx(t.code,{children:`data-headroom*`}),` attributes and CSS custom properties back to their default state via `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Component Expose & Emits API`}),` — exposes `,c.jsx(t.code,{children:`{ isSticky, getValues, update }`}),` through the `,c.jsx(t.code,{children:`expose`}),` getter and emits `,c.jsx(t.code,{children:`headroomScroll`}),` on scroll ticks and `,c.jsx(t.code,{children:`headroomSticky`}),` whenever sticky state transitions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — safe to instantiate and invoke in non-DOM server runtimes without accessing `,c.jsx(t.code,{children:`window`}),` or attaching listeners.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization--static-checks`,children:`Initialization & Static Checks`}),`
`,c.jsx(t.h4,{id:`headroomincludeis`,children:c.jsx(t.code,{children:`HeadroomInclude.is`})}),`
`,c.jsxs(t.p,{children:[`Static predicate checking whether headroom scroll tracking should be active for the given properties (`,c.jsx(t.code,{children:`disappears`}),` is truthy or `,c.jsx(t.code,{children:`transformThreshold`}),` is a finite positive number).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<HeadroomPropsInclude>`}),` — Optional headroom configuration properties.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if headroom tracking is enabled.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { HeadroomInclude } from '@dxtmisha/constructor'

HeadroomInclude.is({ disappears: true }) // true
HeadroomInclude.is({ transformThreshold: 100 }) // true
HeadroomInclude.is({ disappears: false, transformThreshold: 0 }) // false
`})}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the `,c.jsx(t.code,{children:`HeadroomInclude`}),` orchestrator along with its internal `,c.jsx(t.code,{children:`HeadroomElement`}),` and `,c.jsx(t.code,{children:`HeadroomCalculation`}),` helpers without starting DOM listeners or watchers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target headroom HTML element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component BEM and CSS variable naming helper.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<HeadroomEmitsInclude>`}),` — Optional event emitter callback for `,c.jsx(t.code,{children:`headroomScroll`}),` and `,c.jsx(t.code,{children:`headroomSticky`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`HeadroomInclude`}),` — Initialized headroom include instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomInclude } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const headroom = new HeadroomInclude(
  { disappears: true, transformThreshold: 100 },
  element,
  new DesignName('d1.headroom')
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties--accessors`,children:`Public Properties & Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose(): HeadroomExposeInclude`}),` — Returns the component expose object `,c.jsx(t.code,{children:`{ isSticky: () => boolean, getValues: () => HeadroomEventItem, update: () => void }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCalculation(): HeadroomCalculation`}),` — Returns the internal `,c.jsx(t.code,{children:`HeadroomCalculation`}),` reactive metrics helper instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): HeadroomElement`}),` — Returns the internal `,c.jsx(t.code,{children:`HeadroomElement`}),` DOM and geometry helper instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle--manual-synchronization`,children:`Lifecycle & Manual Synchronization`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Recalculates scroll metrics via `,c.jsx(t.code,{children:`calculation.update()`}),` and synchronizes the target element's `,c.jsx(t.code,{children:`data-headroom*`}),` attributes and CSS custom properties via `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.update()
`})}),`
`,c.jsx(t.h4,{id:`onmounted`,children:c.jsx(t.code,{children:`onMounted`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Stops any prior watchers, registers reactive watchers for `,c.jsx(t.code,{children:`calculation.isSticky`}),` (emitting `,c.jsx(t.code,{children:`headroomSticky`}),`) and `,c.jsx(t.code,{children:`[props.disappears, props.transformThreshold, props.scrollElement]`}),` (invoking `,c.jsx(t.code,{children:`toggle()`}),` immediately).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.onMounted()
`})}),`
`,c.jsx(t.h4,{id:`onunmounted`,children:c.jsx(t.code,{children:`onUnmounted`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Stops all registered Vue watchers (`,c.jsx(t.code,{children:`stopWatchers()`}),`) and detaches the active scroll event listener (`,c.jsx(t.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroom.onUnmounted()
`})}),`
`,c.jsx(t.h3,{id:`protected-lifecycle--extensibility-hooks`,children:`Protected Lifecycle & Extensibility Hooks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateElement(): this`}),` — Reads `,c.jsx(t.code,{children:`calculation.eventItem`}),` and applies `,c.jsx(t.code,{children:`updateData()`}),`, `,c.jsx(t.code,{children:`updateTransform()`}),`, and `,c.jsx(t.code,{children:`updateDisappears()`}),` to `,c.jsx(t.code,{children:`headroomElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly onScroll = (): this`}),` — Runs `,c.jsx(t.code,{children:`update()`}),` and emits `,c.jsx(t.code,{children:`'headroomScroll'`}),` with the latest `,c.jsx(t.code,{children:`calculation.eventItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected start(): this`}),` — Starts a passive `,c.jsx(t.code,{children:`scroll`}),` `,c.jsx(t.code,{children:`EventItem`}),` on `,c.jsx(t.code,{children:`headroomElement.eventElement`}),`, reusing the existing active listener if the target element has not changed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stop(): this`}),` — Stops and clears the active `,c.jsx(t.code,{children:`EventItem`}),` scroll listener.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stopWatchers(): this`}),` — Stops and clears all registered `,c.jsx(t.code,{children:`WatchStopHandle`}),` entries.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toggle(): this`}),` — Activates tracking (`,c.jsx(t.code,{children:`calculation.updateValue()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`start()`}),`) when `,c.jsx(t.code,{children:`HeadroomInclude.is(this.props)`}),` is `,c.jsx(t.code,{children:`true`}),`; otherwise stops listening, resets calculation state, and synchronizes DOM state via `,c.jsx(t.code,{children:`updateElement()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`headroompropsinclude`,children:`HeadroomPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scrollElement?: ElementOrWindow | string`}),` — Target scroll container element, `,c.jsx(t.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappears?: boolean`}),` — Enables hiding the element on scroll down and revealing on scroll up.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformThreshold?: number`}),` — Threshold in pixels for transformation calculations.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`headroomemitsinclude`,children:`HeadroomEmitsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headroomScroll: [event: HeadroomEventItem]`}),` — Emitted on each tracked scroll event with current metrics.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headroomSticky: [event: HeadroomEventItem]`}),` — Emitted when `,c.jsx(t.code,{children:`isSticky`}),` changes.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`headroomexposeinclude`,children:`HeadroomExposeInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSticky: () => boolean`}),` — Returns whether the element is currently in sticky scroll state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValues: () => HeadroomEventItem`}),` — Returns a snapshot of current headroom metrics.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update: () => void`}),` — Forces immediate recalculation and DOM synchronization.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};