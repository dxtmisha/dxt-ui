import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ControlAbstract - Keyboard Control & Focus Navigation`}),`
`,c.jsx(t.h1,{id:`controlabstract-class`,children:`ControlAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ControlAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Controller`}),` extending `,c.jsx(t.code,{children:`FrameAbstract`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to provide WAI-ARIA keyboard navigation (`,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),`, `,c.jsx(t.code,{children:`End`}),`) with RTL support and cancellable asynchronous DOM focus delegation across multi-item UI components.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Activation Predicate`}),` — provides `,c.jsx(t.code,{children:`ControlAbstract.is(props)`}),` for declarative lazy instantiation (`,c.jsx(t.code,{children:`canCreate`}),`) in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Boilerplate Event Binding`}),` — exposes a `,c.jsx(t.code,{children:`binds`}),` getter returning `,c.jsx(t.code,{children:`{ onKeydown }`}),` when keyboard control is enabled, or `,c.jsx(t.code,{children:`{}`}),` when disabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IME Composition & Focus Guard`}),` — ignores keyboard navigation events while `,c.jsx(t.code,{children:`event.isComposing`}),` is active or `,c.jsx(t.code,{children:`isFocusable()`}),` is `,c.jsx(t.code,{children:`false`}),`, protecting CJK and Vietnamese IME input sessions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RTL Direction Awareness`}),` — automatically inverts `,c.jsx(t.code,{children:`ArrowLeft`}),` and `,c.jsx(t.code,{children:`ArrowRight`}),` navigation in right-to-left (`,c.jsx(t.code,{children:`dir="rtl"`}),` / computed `,c.jsx(t.code,{children:`direction: rtl`}),`) layouts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cancellable Focus Frames`}),` — inherits `,c.jsx(t.code,{children:`FrameAbstract`}),` (`,c.jsx(t.code,{children:`startFrame`}),` / `,c.jsx(t.code,{children:`stopFrame`}),` / `,c.jsx(t.code,{children:`onUnmounted`}),`) to cancel stale `,c.jsx(t.code,{children:`requestAnimationFrame`}),` callbacks on rapid keypresses or component unmount.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Boundary-Safe Navigation`}),` — guards `,c.jsx(t.code,{children:`set()`}),`, `,c.jsx(t.code,{children:`next()`}),`, `,c.jsx(t.code,{children:`previous()`}),`, `,c.jsx(t.code,{children:`first()`}),`, and `,c.jsx(t.code,{children:`last()`}),` against `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` bounds and empty ranges (`,c.jsx(t.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(t.code,{children:`isDomRuntime()`}),` before invoking `,c.jsx(t.code,{children:`requestAnimationFrame`}),` or querying DOM elements during focus delegation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Checks whether keyboard control and focus navigation are enabled (`,c.jsx(t.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes the abstract controller with component control properties and a Vue `,c.jsx(t.code,{children:`Ref`}),` pointing to the container element.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Component properties containing the optional `,c.jsx(t.code,{children:`control`}),` flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Reference to the root container HTML element used for DOM focus queries.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ControlAbstract`}),` — Base controller state initialized for the subclass.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
import { ControlAbstract, type ControlProps } from '@dxtmisha/constructor'

export class PaginationControl extends ControlAbstract {
  constructor(
    protected override readonly props: Readonly<ControlProps>,
    protected override readonly element: Ref<HTMLElement | undefined>,
    private readonly getCurrent: () => number,
    private readonly getTotal: () => number,
    private readonly onSelect: (index: number) => void
  ) {
    super(props, element)
  }

  protected override getIndex(): number {
    return this.getCurrent()
  }

  protected override getMin(): number {
    return 1
  }

  protected override getMax(): number {
    return this.getTotal()
  }

  protected override getSelector(index: number): string {
    return \`[data-index="\${index}"]\`
  }

  protected override setIndex(index: number): void {
    this.onSelect(index)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Returns `,c.jsx(t.code,{children:`{ onKeydown: this.onKeydown }`}),` when `,c.jsx(t.code,{children:`isFocusable()`}),` returns `,c.jsx(t.code,{children:`true`}),`, or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-state--abstract-contract`,children:`Protected State & Abstract Contract`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFocusable(): boolean`}),` — Checks whether keyboard control is active (defaults to `,c.jsx(t.code,{children:`ControlAbstract.is(this.props)`}),`). Can be overridden in subclasses for additional conditions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRtl(): boolean`}),` — Checks whether the container element or document uses right-to-left (`,c.jsx(t.code,{children:`rtl`}),`) directionality.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getIndex(): number`}),` — Returns the currently active item index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMin(): number`}),` — Returns the minimum selectable index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMax(): number`}),` — Returns the maximum selectable index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getSelector(index: number): string`}),` — Returns the CSS selector used to locate the focusable DOM element for `,c.jsx(t.code,{children:`index`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract setIndex(index: number): void`}),` — Updates the active index in the underlying component state.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`navigation--focus-helpers`,children:`Navigation & Focus Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(index: number): void`}),` — Calls `,c.jsx(t.code,{children:`setIndex(index)`}),` and moves DOM focus via `,c.jsx(t.code,{children:`focus(index)`}),` when `,c.jsx(t.code,{children:`index`}),` is within `,c.jsx(t.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(index?: number): void`}),` — Schedules a cancellable animation frame via `,c.jsx(t.code,{children:`startFrame`}),` (when `,c.jsx(t.code,{children:`isDomRuntime()`}),` is `,c.jsx(t.code,{children:`true`}),`) to query `,c.jsx(t.code,{children:`getSelector(index ?? getIndex())`}),` inside `,c.jsx(t.code,{children:`element`}),` and call `,c.jsx(t.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first(): void`}),` — Navigates and moves focus to `,c.jsx(t.code,{children:`getMin()`}),` via `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last(): void`}),` — Navigates and moves focus to `,c.jsx(t.code,{children:`getMax()`}),` via `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next(): void`}),` — Advances to `,c.jsx(t.code,{children:`getIndex() + 1`}),` and moves focus via `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`previous(): void`}),` — Moves back to `,c.jsx(t.code,{children:`getIndex() - 1`}),` and moves focus via `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Bound handler processing `,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),`, and `,c.jsx(t.code,{children:`End`}),` (respecting `,c.jsx(t.code,{children:`isRtl()`}),`, ignoring `,c.jsx(t.code,{children:`event.isComposing`}),` and `,c.jsx(t.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control?: boolean`}),` — Enables or disables keyboard control and focus navigation (enabled by default unless `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`architecture--lazy-loading-integration`,children:`Architecture & Lazy Loading Integration`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ControlAbstract`}),` is designed to pair with `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` lazy dependency management (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Instantiation`}),`: Register the subclass in `,c.jsx(t.code,{children:`constructorItems`}),` with `,c.jsx(t.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. When `,c.jsx(t.code,{children:`control`}),` is `,c.jsx(t.code,{children:`false`}),` (or a subclass condition fails), the controller instance is never allocated in memory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Updates`}),`: Access `,c.jsx(t.code,{children:`binds`}),` via `,c.jsx(t.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. If `,c.jsx(t.code,{children:`props.control`}),` starts as `,c.jsx(t.code,{children:`true`}),` and later switches to `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`isFocusable()`}),` dynamically returns `,c.jsx(t.code,{children:`false`}),`, causing `,c.jsx(t.code,{children:`binds`}),` to return `,c.jsx(t.code,{children:`{}`}),` and detach `,c.jsx(t.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { CarouselPaginationFocus } from '@dxtmisha/constructor/CarouselPagination'

export class CustomPagination extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focus: {
      item: CarouselPaginationFocus,
      canCreate: () => CarouselPaginationFocus.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        () => this.i('selected')
      ]
    }
  }

  get binds(): ConstrBind {
    return this.callInstance('focus', item => item.binds, {})
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};