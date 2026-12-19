import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/ControlAbstract - Keyboard Control & Focus Navigation`}),`
`,c.jsx(n.h1,{id:`controlabstract-class`,children:`ControlAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ControlAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Controller`}),` extending `,c.jsx(n.code,{children:`FrameAbstract`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to provide WAI-ARIA keyboard navigation (`,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),`, `,c.jsx(n.code,{children:`End`}),`) with RTL support and cancellable asynchronous DOM focus delegation across multi-item UI components.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Activation Predicate`}),` — provides `,c.jsx(n.code,{children:`ControlAbstract.is(props)`}),` for declarative lazy instantiation (`,c.jsx(n.code,{children:`canCreate`}),`) in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Boilerplate Event Binding`}),` — exposes a `,c.jsx(n.code,{children:`binds`}),` getter returning `,c.jsx(n.code,{children:`{ onKeydown }`}),` when keyboard control is enabled, or `,c.jsx(n.code,{children:`{}`}),` when disabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IME Composition & Focus Guard`}),` — ignores keyboard navigation events while `,c.jsx(n.code,{children:`event.isComposing`}),` is active or `,c.jsx(n.code,{children:`isFocusable()`}),` is `,c.jsx(n.code,{children:`false`}),`, protecting CJK and Vietnamese IME input sessions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RTL Direction Awareness`}),` — automatically inverts `,c.jsx(n.code,{children:`ArrowLeft`}),` and `,c.jsx(n.code,{children:`ArrowRight`}),` navigation in right-to-left (`,c.jsx(n.code,{children:`dir="rtl"`}),` / computed `,c.jsx(n.code,{children:`direction: rtl`}),`) layouts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cancellable Focus Frames`}),` — inherits `,c.jsx(n.code,{children:`FrameAbstract`}),` (`,c.jsx(n.code,{children:`startFrame`}),` / `,c.jsx(n.code,{children:`stopFrame`}),` / `,c.jsx(n.code,{children:`onUnmounted`}),`) to cancel stale `,c.jsx(n.code,{children:`requestAnimationFrame`}),` callbacks on rapid keypresses or component unmount.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Boundary-Safe Navigation`}),` — guards `,c.jsx(n.code,{children:`set()`}),`, `,c.jsx(n.code,{children:`next()`}),`, `,c.jsx(n.code,{children:`previous()`}),`, `,c.jsx(n.code,{children:`first()`}),`, and `,c.jsx(n.code,{children:`last()`}),` against `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` bounds and empty ranges (`,c.jsx(n.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(n.code,{children:`isDomRuntime()`}),` before invoking `,c.jsx(n.code,{children:`requestAnimationFrame`}),` or querying DOM elements during focus delegation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Checks whether keyboard control and focus navigation are enabled (`,c.jsx(n.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the abstract controller with component control properties and a Vue `,c.jsx(n.code,{children:`Ref`}),` pointing to the container element.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Component properties containing the optional `,c.jsx(n.code,{children:`control`}),` flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Reference to the root container HTML element used for DOM focus queries.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ControlAbstract`}),` — Base controller state initialized for the subclass.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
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
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Returns `,c.jsx(n.code,{children:`{ onKeydown: this.onKeydown }`}),` when `,c.jsx(n.code,{children:`isFocusable()`}),` returns `,c.jsx(n.code,{children:`true`}),`, or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-state--abstract-contract`,children:`Protected State & Abstract Contract`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusable(): boolean`}),` — Checks whether keyboard control is active (defaults to `,c.jsx(n.code,{children:`ControlAbstract.is(this.props)`}),`). Can be overridden in subclasses for additional conditions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRtl(): boolean`}),` — Checks whether the container element or document uses right-to-left (`,c.jsx(n.code,{children:`rtl`}),`) directionality.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getIndex(): number`}),` — Returns the currently active item index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMin(): number`}),` — Returns the minimum selectable index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMax(): number`}),` — Returns the maximum selectable index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getSelector(index: number): string`}),` — Returns the CSS selector used to locate the focusable DOM element for `,c.jsx(n.code,{children:`index`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract setIndex(index: number): void`}),` — Updates the active index in the underlying component state.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`navigation--focus-helpers`,children:`Navigation & Focus Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(index: number): void`}),` — Calls `,c.jsx(n.code,{children:`setIndex(index)`}),` and moves DOM focus via `,c.jsx(n.code,{children:`focus(index)`}),` when `,c.jsx(n.code,{children:`index`}),` is within `,c.jsx(n.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(index?: number): void`}),` — Schedules a cancellable animation frame via `,c.jsx(n.code,{children:`startFrame`}),` (when `,c.jsx(n.code,{children:`isDomRuntime()`}),` is `,c.jsx(n.code,{children:`true`}),`) to query `,c.jsx(n.code,{children:`getSelector(index ?? getIndex())`}),` inside `,c.jsx(n.code,{children:`element`}),` and call `,c.jsx(n.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first(): void`}),` — Navigates and moves focus to `,c.jsx(n.code,{children:`getMin()`}),` via `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`last(): void`}),` — Navigates and moves focus to `,c.jsx(n.code,{children:`getMax()`}),` via `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next(): void`}),` — Advances to `,c.jsx(n.code,{children:`getIndex() + 1`}),` and moves focus via `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`previous(): void`}),` — Moves back to `,c.jsx(n.code,{children:`getIndex() - 1`}),` and moves focus via `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Bound handler processing `,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),`, and `,c.jsx(n.code,{children:`End`}),` (respecting `,c.jsx(n.code,{children:`isRtl()`}),`, ignoring `,c.jsx(n.code,{children:`event.isComposing`}),` and `,c.jsx(n.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control?: boolean`}),` — Enables or disables keyboard control and focus navigation (enabled by default unless `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`architecture--lazy-loading-integration`,children:`Architecture & Lazy Loading Integration`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ControlAbstract`}),` is designed to pair with `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` lazy dependency management (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Instantiation`}),`: Register the subclass in `,c.jsx(n.code,{children:`constructorItems`}),` with `,c.jsx(n.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. When `,c.jsx(n.code,{children:`control`}),` is `,c.jsx(n.code,{children:`false`}),` (or a subclass condition fails), the controller instance is never allocated in memory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Updates`}),`: Access `,c.jsx(n.code,{children:`binds`}),` via `,c.jsx(n.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. If `,c.jsx(n.code,{children:`props.control`}),` starts as `,c.jsx(n.code,{children:`true`}),` and later switches to `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`isFocusable()`}),` dynamically returns `,c.jsx(n.code,{children:`false`}),`, causing `,c.jsx(n.code,{children:`binds`}),` to return `,c.jsx(n.code,{children:`{}`}),` and detach `,c.jsx(n.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};