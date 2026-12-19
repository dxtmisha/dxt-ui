import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/HeadroomInclude - Headroom Lifecycle & Scroll Orchestrator`}),`
`,c.jsx(n.h1,{id:`headroominclude-class`,children:`HeadroomInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`HeadroomInclude`}),` class is a `,c.jsx(n.strong,{children:`Lifecycle Logic Include Class`}),` (extending `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` used by the `,c.jsx(n.code,{children:`Headroom`}),` component constructor to orchestrate scroll listening via `,c.jsx(n.code,{children:`EventItem`}),`, reactive scroll and offset calculations via `,c.jsx(n.code,{children:`HeadroomCalculation`}),`, DOM attribute and CSS custom property synchronization via `,c.jsx(n.code,{children:`HeadroomElement`}),`, and `,c.jsx(n.code,{children:`headroomScroll`}),` / `,c.jsx(n.code,{children:`headroomSticky`}),` event emissions.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Activation Predicate`}),` — `,c.jsx(n.code,{children:`HeadroomInclude.is(props)`}),` determines whether headroom tracking is needed (`,c.jsx(n.code,{children:`disappears`}),` enabled or finite positive `,c.jsx(n.code,{children:`transformThreshold`}),`), allowing `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` to skip instantiation completely for static sticky headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Lifecycle Management`}),` — constructor runs with zero side effects; `,c.jsx(n.code,{children:`onMounted()`}),` registers reactive Vue watchers and starts passive scroll tracking, while `,c.jsx(n.code,{children:`onUnmounted()`}),` stops all watchers and detaches scroll listeners cleanly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Passive Managed Scroll Listener`}),` — binds `,c.jsx(n.code,{children:`{ passive: true }`}),` scroll listeners via `,c.jsx(n.code,{children:`EventItem`}),`, reusing the active listener when `,c.jsx(n.code,{children:`disappears`}),` or `,c.jsx(n.code,{children:`transformThreshold`}),` changes on the same scroll target and cleanly switching targets when `,c.jsx(n.code,{children:`scrollElement`}),` changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pre-Scrolled Page Synchronization`}),` — synchronizes initial scroll state via `,c.jsx(n.code,{children:`calculation.updateValue()`}),` followed by `,c.jsx(n.code,{children:`update()`}),` so headers mounted on an already-scrolled page reflect sticky state without falsely hiding on mount.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Complete DOM State Cleanup`}),` — disabling headroom stops listening, resets `,c.jsx(n.code,{children:`HeadroomCalculation`}),`, and synchronizes `,c.jsx(n.code,{children:`data-headroom*`}),` attributes and CSS custom properties back to their default state via `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Component Expose & Emits API`}),` — exposes `,c.jsx(n.code,{children:`{ isSticky, getValues, update }`}),` through the `,c.jsx(n.code,{children:`expose`}),` getter and emits `,c.jsx(n.code,{children:`headroomScroll`}),` on scroll ticks and `,c.jsx(n.code,{children:`headroomSticky`}),` whenever sticky state transitions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — safe to instantiate and invoke in non-DOM server runtimes without accessing `,c.jsx(n.code,{children:`window`}),` or attaching listeners.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization--static-checks`,children:`Initialization & Static Checks`}),`
`,c.jsx(n.h4,{id:`headroomincludeis`,children:c.jsx(n.code,{children:`HeadroomInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Static predicate checking whether headroom scroll tracking should be active for the given properties (`,c.jsx(n.code,{children:`disappears`}),` is truthy or `,c.jsx(n.code,{children:`transformThreshold`}),` is a finite positive number).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<HeadroomPropsInclude>`}),` — Optional headroom configuration properties.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if headroom tracking is enabled.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { HeadroomInclude } from '@dxtmisha/constructor'

HeadroomInclude.is({ disappears: true }) // true
HeadroomInclude.is({ transformThreshold: 100 }) // true
HeadroomInclude.is({ disappears: false, transformThreshold: 0 }) // false
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the `,c.jsx(n.code,{children:`HeadroomInclude`}),` orchestrator along with its internal `,c.jsx(n.code,{children:`HeadroomElement`}),` and `,c.jsx(n.code,{children:`HeadroomCalculation`}),` helpers without starting DOM listeners or watchers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target headroom HTML element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component BEM and CSS variable naming helper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<HeadroomEmitsInclude>`}),` — Optional event emitter callback for `,c.jsx(n.code,{children:`headroomScroll`}),` and `,c.jsx(n.code,{children:`headroomSticky`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`HeadroomInclude`}),` — Initialized headroom include instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomInclude } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const headroom = new HeadroomInclude(
  { disappears: true, transformThreshold: 100 },
  element,
  new DesignName('d1.headroom')
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties--accessors`,children:`Public Properties & Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): HeadroomExposeInclude`}),` — Returns the component expose object `,c.jsx(n.code,{children:`{ isSticky: () => boolean, getValues: () => HeadroomEventItem, update: () => void }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculation(): HeadroomCalculation`}),` — Returns the internal `,c.jsx(n.code,{children:`HeadroomCalculation`}),` reactive metrics helper instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): HeadroomElement`}),` — Returns the internal `,c.jsx(n.code,{children:`HeadroomElement`}),` DOM and geometry helper instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle--manual-synchronization`,children:`Lifecycle & Manual Synchronization`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Recalculates scroll metrics via `,c.jsx(n.code,{children:`calculation.update()`}),` and synchronizes the target element's `,c.jsx(n.code,{children:`data-headroom*`}),` attributes and CSS custom properties via `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.update()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Stops any prior watchers, registers reactive watchers for `,c.jsx(n.code,{children:`calculation.isSticky`}),` (emitting `,c.jsx(n.code,{children:`headroomSticky`}),`) and `,c.jsx(n.code,{children:`[props.disappears, props.transformThreshold, props.scrollElement]`}),` (invoking `,c.jsx(n.code,{children:`toggle()`}),` immediately).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Stops all registered Vue watchers (`,c.jsx(n.code,{children:`stopWatchers()`}),`) and detaches the active scroll event listener (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onUnmounted()
`})}),`
`,c.jsx(n.h3,{id:`protected-lifecycle--extensibility-hooks`,children:`Protected Lifecycle & Extensibility Hooks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateElement(): this`}),` — Reads `,c.jsx(n.code,{children:`calculation.eventItem`}),` and applies `,c.jsx(n.code,{children:`updateData()`}),`, `,c.jsx(n.code,{children:`updateTransform()`}),`, and `,c.jsx(n.code,{children:`updateDisappears()`}),` to `,c.jsx(n.code,{children:`headroomElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly onScroll = (): this`}),` — Runs `,c.jsx(n.code,{children:`update()`}),` and emits `,c.jsx(n.code,{children:`'headroomScroll'`}),` with the latest `,c.jsx(n.code,{children:`calculation.eventItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): this`}),` — Starts a passive `,c.jsx(n.code,{children:`scroll`}),` `,c.jsx(n.code,{children:`EventItem`}),` on `,c.jsx(n.code,{children:`headroomElement.eventElement`}),`, reusing the existing active listener if the target element has not changed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): this`}),` — Stops and clears the active `,c.jsx(n.code,{children:`EventItem`}),` scroll listener.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): this`}),` — Stops and clears all registered `,c.jsx(n.code,{children:`WatchStopHandle`}),` entries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toggle(): this`}),` — Activates tracking (`,c.jsx(n.code,{children:`calculation.updateValue()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`start()`}),`) when `,c.jsx(n.code,{children:`HeadroomInclude.is(this.props)`}),` is `,c.jsx(n.code,{children:`true`}),`; otherwise stops listening, resets calculation state, and synchronizes DOM state via `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`headroompropsinclude`,children:`HeadroomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scrollElement?: ElementOrWindow | string`}),` — Target scroll container element, `,c.jsx(n.code,{children:`window`}),`, or CSS selector.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappears?: boolean`}),` — Enables hiding the element on scroll down and revealing on scroll up.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold?: number`}),` — Threshold in pixels for transformation calculations.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomemitsinclude`,children:`HeadroomEmitsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomScroll: [event: HeadroomEventItem]`}),` — Emitted on each tracked scroll event with current metrics.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomSticky: [event: HeadroomEventItem]`}),` — Emitted when `,c.jsx(n.code,{children:`isSticky`}),` changes.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomexposeinclude`,children:`HeadroomExposeInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: () => boolean`}),` — Returns whether the element is currently in sticky scroll state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValues: () => HeadroomEventItem`}),` — Returns a snapshot of current headroom metrics.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update: () => void`}),` — Forces immediate recalculation and DOM synchronization.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};