import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/StickyInclude - Sticky Position & Scroll Lifecycle Helper`}),`
`,c.jsx(t.h1,{id:`stickyinclude-class`,children:`StickyInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`StickyInclude`}),` class is a `,c.jsx(t.strong,{children:`Lifecycle Logic Include Class`}),` (extending `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`) in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` that manages sticky vertical positioning of an element (such as a table header) within the visible boundaries of its parent container. It automatically discovers scrollable ancestors or tracks a custom scroll container, observes element and parent resize events via `,c.jsx(t.code,{children:`EventItem`}),`, and synchronizes CSS custom properties and `,c.jsx(t.code,{children:`dataset`}),` attributes during scrolling.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lazy Activation Predicate (`,c.jsx(t.code,{children:`StickyInclude.is`}),`)`]}),` — static predicate checking `,c.jsx(t.code,{children:`stickyScrollBottom`}),` and unwrapped `,c.jsx(t.code,{children:`stickyEnable`}),` (defaulting to `,c.jsx(t.code,{children:`true`}),`), allowing `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` orchestrators (such as `,c.jsx(t.code,{children:`Table`}),`) to defer instantiation via `,c.jsx(t.code,{children:`conditions`}),` until sticky tracking is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Coordinated Lifecycle (`,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — constructor executes with zero side effects; `,c.jsx(t.code,{children:`onMounted()`}),` registers reactive Vue watchers and starts tracking via `,c.jsx(t.code,{children:`reset()`}),`, while `,c.jsx(t.code,{children:`onUnmounted()`}),` stops all watchers, removes scroll/resize listeners, cancels timers, and restores DOM styles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clamped Offset Calculation`}),` — calculates the vertical offset relative to the primary scroll container and parent bounding box, clamping it strictly within `,c.jsx(t.code,{children:`[0, parentHeight - elementHeight]`}),` and falling back to `,c.jsx(t.code,{children:`0`}),` for non-finite `,c.jsx(t.code,{children:`stickyTop`}),` values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Container Scroll Discovery`}),` — automatically walks DOM ancestors for `,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` (`,c.jsx(t.code,{children:`auto`}),` or `,c.jsx(t.code,{children:`scroll`}),`) plus `,c.jsx(t.code,{children:`window`}),` as fallback, or binds directly to a custom `,c.jsx(t.code,{children:`stickyScrollContainer`}),` (`,c.jsx(t.code,{children:`string | HTMLElement | Window`}),`) with `,c.jsx(t.code,{children:`{ passive: true }`}),` listeners.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resize Tracking`}),` — attaches managed `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` listeners (`,c.jsx(t.code,{children:`ResizeObserver`}),`) on both the target element and parent container to keep position and height CSS variables synchronized when layout dimensions change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Active Scroll Dataset Debounce`}),` — sets `,c.jsx(t.code,{children:`data-sticky="active"`}),` when offset is greater than `,c.jsx(t.code,{children:`0`}),`, and toggles `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` during scroll when `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),`, clearing it after `,c.jsx(t.code,{children:`64ms`}),` of scroll inactivity without scheduling timers below the threshold.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Reactive Props`}),` — accepts either a readonly props object or a getter callback `,c.jsx(t.code,{children:`() => Readonly<StickyPropsInclude>`}),`, unwrapping `,c.jsx(t.code,{children:`Ref`}),` values for `,c.jsx(t.code,{children:`stickyTop`}),` and `,c.jsx(t.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — guards DOM and `,c.jsx(t.code,{children:`window`}),` access via `,c.jsx(t.code,{children:`isDomRuntime()`}),` and `,c.jsx(t.code,{children:`isWindow()`}),`, ensuring safe execution on the server without throwing `,c.jsx(t.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization--static-checks`,children:`Initialization & Static Checks`}),`
`,c.jsx(t.h4,{id:`stickyincludeis`,children:c.jsx(t.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(t.p,{children:[`Static predicate checking whether sticky positioning is enabled for the given properties or getter callback (`,c.jsx(t.code,{children:`stickyScrollBottom`}),` is truthy and unwrapped `,c.jsx(t.code,{children:`stickyEnable`}),` is not `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Optional sticky configuration properties or getter callback.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if sticky tracking is enabled.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the `,c.jsx(t.code,{children:`StickyInclude`}),` controller with reactive properties, naming helper, and element/parent references without attaching DOM listeners or watchers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Input sticky configuration properties or getter callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve CSS custom property names (`,c.jsx(t.code,{children:`sticky-fix`}),`, `,c.jsx(t.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target sticky element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the bounding parent container element.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`StickyInclude`}),` — Initialized sticky controller instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { StickyInclude } from '@dxtmisha/constructor'

const headerElement = ref<HTMLElement>()
const tableElement = ref<HTMLElement>()

const sticky = new StickyInclude(
  () => ({
    stickyScrollBottom: true,
    stickyEnable: true,
    stickyTop: 16
  }),
  new DesignName('d1.table'),
  headerElement,
  tableElement
)
`})}),`
`,c.jsx(t.h3,{id:`lifecycle--scroll-positioning`,children:`Lifecycle & Scroll Positioning`}),`
`,c.jsx(t.h4,{id:`updateposition`,children:c.jsx(t.code,{children:`updatePosition`})}),`
`,c.jsxs(t.p,{children:[`Computes the clamped top offset and updates the target element's CSS custom properties (`,c.jsx(t.code,{children:`--<prefix>-sys-sticky-fix`}),` and `,c.jsx(t.code,{children:`--<prefix>-sys-sticky-height`}),`) and `,c.jsx(t.code,{children:`data-sticky="active"`}),` attribute.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(t.h4,{id:`onmounted`,children:c.jsx(t.code,{children:`onMounted`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Stops any previously registered watchers, registers reactive watchers for `,c.jsx(t.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (triggering `,c.jsx(t.code,{children:`reset()`}),`) and `,c.jsx(t.code,{children:`stickyTop`}),` (triggering `,c.jsx(t.code,{children:`updatePosition()`}),` when enabled), and starts tracking cleanly via `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(t.h4,{id:`onunmounted`,children:c.jsx(t.code,{children:`onUnmounted`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Stops all registered Vue watchers (`,c.jsx(t.code,{children:`stopWatchers()`}),`), detaches all scroll and resize `,c.jsx(t.code,{children:`EventItem`}),` listeners, clears pending timeouts, and removes applied inline CSS custom properties and dataset attributes (`,c.jsx(t.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(t.h4,{id:`onscroll`,children:c.jsx(t.code,{children:`onScroll`})}),`
`,c.jsxs(t.p,{children:[`Passive scroll event handler. Runs `,c.jsx(t.code,{children:`updatePosition()`}),`, cancels any pending scroll-end timeout, and sets `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` when `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),` with a `,c.jsx(t.code,{children:`64ms`}),` cleanup timer (or removes `,c.jsx(t.code,{children:`data-sticky-scroll`}),` immediately otherwise).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(t.h3,{id:`protected-calculation--lifecycle-hooks`,children:`Protected Calculation & Lifecycle Hooks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isEnabled(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`stickyScrollBottom`}),` is truthy and unwrapped `,c.jsx(t.code,{children:`stickyEnable`}),` is not `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClampedTop(): number | undefined`}),` — Computes the vertical sticky offset clamped between `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`parentRect.height - element.offsetHeight`}),`, relative to the primary scroll container and finite `,c.jsx(t.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomProperty(): string`}),` — Returns the CSS custom property name for top offset via `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomPropertyHeight(): string`}),` — Returns the CSS custom property name for element height via `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetProperty(): string`}),` — Returns the dataset key `,c.jsx(t.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetScrollProperty(): string`}),` — Returns the dataset key `,c.jsx(t.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Resolves the current configuration object via `,c.jsx(t.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Discovers all vertically scrollable ancestor elements (`,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` set to `,c.jsx(t.code,{children:`'auto'`}),` or `,c.jsx(t.code,{children:`'scroll'`}),`) plus `,c.jsx(t.code,{children:`window`}),` under an `,c.jsx(t.code,{children:`isDomRuntime()`}),` guard.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollTop(): number`}),` — Returns the current vertical scroll position of the primary scroll container (`,c.jsx(t.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` or `,c.jsx(t.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Deletes the active scroll dataset attribute from the specified or tracked element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected reset(): void`}),` — Calls `,c.jsx(t.code,{children:`stop()`}),` followed by `,c.jsx(t.code,{children:`start()`}),` to cleanly rebind listeners and recalculate styles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeElement(): this`}),` — Starts an `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` observer on `,c.jsx(t.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeParent(): this`}),` — Starts an `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` observer on `,c.jsx(t.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventScroll(): this`}),` — Attaches passive `,c.jsx(t.code,{children:`'scroll'`}),` `,c.jsx(t.code,{children:`EventItem`}),` listeners to every container in `,c.jsx(t.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initScrollContainer(): this`}),` — Resolves `,c.jsx(t.code,{children:`stickyScrollContainer`}),` via `,c.jsx(t.code,{children:`getElementOrWindow`}),` or falls back to `,c.jsx(t.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected start(): void`}),` — Starts scroll/resize tracking and performs initial positioning when enabled and both DOM refs exist.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stop(): void`}),` — Stops all scroll/resize listeners, clears `,c.jsx(t.code,{children:`scrollTimeout`}),`, removes inline CSS variables and dataset attributes, and clears `,c.jsx(t.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stopWatchers(): void`}),` — Stops and clears all registered `,c.jsx(t.code,{children:`WatchStopHandle`}),` entries.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`scroll-container-helpers`,children:`Scroll Container Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Checks whether the target scrolls the page itself.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Returns the box that CSS sticky positioning of the element is bound to, skipping boxes with `,c.jsx(t.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollBottom?: boolean`}),` — Enables bottom sticky scrollbar and sticky tracking mode.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Top offset in pixels from the visible top boundary of the scroll container.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Custom scroll container CSS selector, `,c.jsx(t.code,{children:`HTMLElement`}),`, or `,c.jsx(t.code,{children:`Window`}),`. Defaults to scrollable ancestors and `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Enables or disables active sticky tracking (defaults to `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`stickyScrollBottom`}),` is enabled).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};