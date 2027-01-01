import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/StickyInclude - Sticky Position & Scroll Lifecycle Helper`}),`
`,c.jsx(n.h1,{id:`stickyinclude-class`,children:`StickyInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`StickyInclude`}),` class is a `,c.jsx(n.strong,{children:`Lifecycle Logic Include Class`}),` (extending `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` that manages sticky vertical positioning of an element (such as a table header) within the visible boundaries of its parent container. It automatically discovers scrollable ancestors or tracks a custom scroll container, observes element and parent resize events via `,c.jsx(n.code,{children:`EventItem`}),`, and synchronizes CSS custom properties and `,c.jsx(n.code,{children:`dataset`}),` attributes during scrolling.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lazy Activation Predicate (`,c.jsx(n.code,{children:`StickyInclude.is`}),`)`]}),` — static predicate checking `,c.jsx(n.code,{children:`stickyScrollBottom`}),` and unwrapped `,c.jsx(n.code,{children:`stickyEnable`}),` (defaulting to `,c.jsx(n.code,{children:`true`}),`), allowing `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` orchestrators (such as `,c.jsx(n.code,{children:`Table`}),`) to defer instantiation via `,c.jsx(n.code,{children:`conditions`}),` until sticky tracking is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Coordinated Lifecycle (`,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — constructor executes with zero side effects; `,c.jsx(n.code,{children:`onMounted()`}),` registers reactive Vue watchers and starts tracking via `,c.jsx(n.code,{children:`reset()`}),`, while `,c.jsx(n.code,{children:`onUnmounted()`}),` stops all watchers, removes scroll/resize listeners, cancels timers, and restores DOM styles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clamped Offset Calculation`}),` — calculates the vertical offset relative to the primary scroll container and parent bounding box, clamping it strictly within `,c.jsx(n.code,{children:`[0, parentHeight - elementHeight]`}),` and falling back to `,c.jsx(n.code,{children:`0`}),` for non-finite `,c.jsx(n.code,{children:`stickyTop`}),` values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Container Scroll Discovery`}),` — automatically walks DOM ancestors for `,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` (`,c.jsx(n.code,{children:`auto`}),` or `,c.jsx(n.code,{children:`scroll`}),`) plus `,c.jsx(n.code,{children:`window`}),` as fallback, or binds directly to a custom `,c.jsx(n.code,{children:`stickyScrollContainer`}),` (`,c.jsx(n.code,{children:`string | HTMLElement | Window`}),`) with `,c.jsx(n.code,{children:`{ passive: true }`}),` listeners.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resize Tracking`}),` — attaches managed `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` listeners (`,c.jsx(n.code,{children:`ResizeObserver`}),`) on both the target element and parent container to keep position and height CSS variables synchronized when layout dimensions change.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Active Scroll Dataset Debounce`}),` — sets `,c.jsx(n.code,{children:`data-sticky="active"`}),` when offset is greater than `,c.jsx(n.code,{children:`0`}),`, and toggles `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` during scroll when `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),`, clearing it after `,c.jsx(n.code,{children:`64ms`}),` of scroll inactivity without scheduling timers below the threshold.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Reactive Props`}),` — accepts either a readonly props object or a getter callback `,c.jsx(n.code,{children:`() => Readonly<StickyPropsInclude>`}),`, unwrapping `,c.jsx(n.code,{children:`Ref`}),` values for `,c.jsx(n.code,{children:`stickyTop`}),` and `,c.jsx(n.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — guards DOM and `,c.jsx(n.code,{children:`window`}),` access via `,c.jsx(n.code,{children:`isDomRuntime()`}),` and `,c.jsx(n.code,{children:`isWindow()`}),`, ensuring safe execution on the server without throwing `,c.jsx(n.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization--static-checks`,children:`Initialization & Static Checks`}),`
`,c.jsx(n.h4,{id:`stickyincludeis`,children:c.jsx(n.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Static predicate checking whether sticky positioning is enabled for the given properties or getter callback (`,c.jsx(n.code,{children:`stickyScrollBottom`}),` is truthy and unwrapped `,c.jsx(n.code,{children:`stickyEnable`}),` is not `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Optional sticky configuration properties or getter callback.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if sticky tracking is enabled.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the `,c.jsx(n.code,{children:`StickyInclude`}),` controller with reactive properties, naming helper, and element/parent references without attaching DOM listeners or watchers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Input sticky configuration properties or getter callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve CSS custom property names (`,c.jsx(n.code,{children:`sticky-fix`}),`, `,c.jsx(n.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target sticky element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the bounding parent container element.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`StickyInclude`}),` — Initialized sticky controller instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`lifecycle--scroll-positioning`,children:`Lifecycle & Scroll Positioning`}),`
`,c.jsx(n.h4,{id:`updateposition`,children:c.jsx(n.code,{children:`updatePosition`})}),`
`,c.jsxs(n.p,{children:[`Computes the clamped top offset and updates the target element's CSS custom properties (`,c.jsx(n.code,{children:`--<prefix>-sys-sticky-fix`}),` and `,c.jsx(n.code,{children:`--<prefix>-sys-sticky-height`}),`) and `,c.jsx(n.code,{children:`data-sticky="active"`}),` attribute.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Stops any previously registered watchers, registers reactive watchers for `,c.jsx(n.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (triggering `,c.jsx(n.code,{children:`reset()`}),`) and `,c.jsx(n.code,{children:`stickyTop`}),` (triggering `,c.jsx(n.code,{children:`updatePosition()`}),` when enabled), and starts tracking cleanly via `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Stops all registered Vue watchers (`,c.jsx(n.code,{children:`stopWatchers()`}),`), detaches all scroll and resize `,c.jsx(n.code,{children:`EventItem`}),` listeners, clears pending timeouts, and removes applied inline CSS custom properties and dataset attributes (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(n.h4,{id:`onscroll`,children:c.jsx(n.code,{children:`onScroll`})}),`
`,c.jsxs(n.p,{children:[`Passive scroll event handler. Runs `,c.jsx(n.code,{children:`updatePosition()`}),`, cancels any pending scroll-end timeout, and sets `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` when `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),` with a `,c.jsx(n.code,{children:`64ms`}),` cleanup timer (or removes `,c.jsx(n.code,{children:`data-sticky-scroll`}),` immediately otherwise).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(n.h3,{id:`protected-calculation--lifecycle-hooks`,children:`Protected Calculation & Lifecycle Hooks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isEnabled(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`stickyScrollBottom`}),` is truthy and unwrapped `,c.jsx(n.code,{children:`stickyEnable`}),` is not `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClampedTop(): number | undefined`}),` — Computes the vertical sticky offset clamped between `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`parentRect.height - element.offsetHeight`}),`, relative to the primary scroll container and finite `,c.jsx(n.code,{children:`stickyTop`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomProperty(): string`}),` — Returns the CSS custom property name for top offset via `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomPropertyHeight(): string`}),` — Returns the CSS custom property name for element height via `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetProperty(): string`}),` — Returns the dataset key `,c.jsx(n.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetScrollProperty(): string`}),` — Returns the dataset key `,c.jsx(n.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Resolves the current configuration object via `,c.jsx(n.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Discovers all vertically scrollable ancestor elements (`,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` set to `,c.jsx(n.code,{children:`'auto'`}),` or `,c.jsx(n.code,{children:`'scroll'`}),`) plus `,c.jsx(n.code,{children:`window`}),` under an `,c.jsx(n.code,{children:`isDomRuntime()`}),` guard.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollTop(): number`}),` — Returns the current vertical scroll position of the primary scroll container (`,c.jsx(n.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` or `,c.jsx(n.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Deletes the active scroll dataset attribute from the specified or tracked element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected reset(): void`}),` — Calls `,c.jsx(n.code,{children:`stop()`}),` followed by `,c.jsx(n.code,{children:`start()`}),` to cleanly rebind listeners and recalculate styles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeElement(): this`}),` — Starts an `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` observer on `,c.jsx(n.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeParent(): this`}),` — Starts an `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` observer on `,c.jsx(n.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventScroll(): this`}),` — Attaches passive `,c.jsx(n.code,{children:`'scroll'`}),` `,c.jsx(n.code,{children:`EventItem`}),` listeners to every container in `,c.jsx(n.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initScrollContainer(): this`}),` — Resolves `,c.jsx(n.code,{children:`stickyScrollContainer`}),` via `,c.jsx(n.code,{children:`getElementOrWindow`}),` or falls back to `,c.jsx(n.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): void`}),` — Starts scroll/resize tracking and performs initial positioning when enabled and both DOM refs exist.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): void`}),` — Stops all scroll/resize listeners, clears `,c.jsx(n.code,{children:`scrollTimeout`}),`, removes inline CSS variables and dataset attributes, and clears `,c.jsx(n.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): void`}),` — Stops and clears all registered `,c.jsx(n.code,{children:`WatchStopHandle`}),` entries.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`scroll-container-helpers`,children:`Scroll Container Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Checks whether the target scrolls the page itself.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Returns the box that CSS sticky positioning of the element is bound to, skipping boxes with `,c.jsx(n.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollBottom?: boolean`}),` — Enables bottom sticky scrollbar and sticky tracking mode.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Top offset in pixels from the visible top boundary of the scroll container.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Custom scroll container CSS selector, `,c.jsx(n.code,{children:`HTMLElement`}),`, or `,c.jsx(n.code,{children:`Window`}),`. Defaults to scrollable ancestors and `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Enables or disables active sticky tracking (defaults to `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`stickyScrollBottom`}),` is enabled).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};