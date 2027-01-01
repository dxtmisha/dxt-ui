import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/EventClickInclude - Click, Keyboard & Router Event Handler`}),`
`,c.jsx(t.h1,{id:`eventclickinclude-class`,children:`EventClickInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`EventClickInclude`}),` class is a `,c.jsx(t.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` responsible for unified pointer click handling, keyboard activation (`,c.jsx(t.code,{children:`Enter`}),` and `,c.jsx(t.code,{children:`Space`}),`), router navigation via `,c.jsx(t.code,{children:`RouterItemRef`}),`, native `,c.jsx(t.code,{children:`<a>`}),` href resolution, and emitting standardized `,c.jsx(t.code,{children:`click`}),` and `,c.jsx(t.code,{children:`clickLite`}),` events.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Element Bindings`}),` — `,c.jsx(t.code,{children:`binds`}),` aggregates `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`onClick`}),`, and `,c.jsx(t.code,{children:`onKeydown`}),` into a single object ready to spread onto interactive root elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Router & Link Resolution`}),` — `,c.jsx(t.code,{children:`href`}),` uses Vue Router to resolve nonempty strings, objects with `,c.jsx(t.code,{children:`path`}),`, and named routes. A string or path destination uses `,c.jsx(t.code,{children:`props.href`}),` as a fallback when the router is unavailable. `,c.jsx(t.code,{children:`onClick`}),` delegates active `,c.jsx(t.code,{children:`to`}),` navigation to `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` and calls `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested Anchor Guard`}),` — `,c.jsx(t.code,{children:`isTargetHref`}),` detects clicks or keyboard activations targeting an `,c.jsx(t.code,{children:`<a>`}),` element whose `,c.jsx(t.code,{children:`href`}),` matches `,c.jsx(t.code,{children:`props.href`}),` (when `,c.jsx(t.code,{children:`props.to`}),` is absent) so native link behavior proceeds without duplicate custom emits.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Activity & Readonly Awareness`}),` — lazily evaluates the `,c.jsx(t.code,{children:`enabled`}),` callback (`,c.jsx(t.code,{children:`EnabledInclude`}),`) on every interaction, blocking disabled elements (`,c.jsx(t.code,{children:`preventDefault()`}),`) while still allowing `,c.jsx(t.code,{children:`icon-trailing`}),` clicks in readonly mode (`,c.jsx(t.code,{children:`!isDisabled`}),` and `,c.jsx(t.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Value & Target Type Extraction`}),` — resolves `,c.jsx(t.code,{children:`data-event-type`}),` from the closest ancestor element (defaulting to `,c.jsx(t.code,{children:`'click'`}),`) and preserves falsy values (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`) via nullish coalescing (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IME-Safe Keyboard Handling`}),` — `,c.jsx(t.code,{children:`onKeydown`}),` delegates to `,c.jsx(t.code,{children:`isEnter(event)`}),`, automatically ignoring `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` presses while `,c.jsx(t.code,{children:`event.isComposing`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the click event helper with optional component properties, a lazy activity-state getter, and an event emitter callback.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: EventClickProps`}),` — Optional component properties containing `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`detail`}),`, and `,c.jsx(t.code,{children:`index`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Optional lazy callback returning the active `,c.jsx(t.code,{children:`EnabledInclude`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Optional component emitter function used to trigger `,c.jsx(t.code,{children:`click`}),` and `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`EventClickInclude`}),` — Initialized click event handler instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Returns `,c.jsx(t.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` for binding onto the root element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose(): EventClickExpose`}),` — Returns `,c.jsx(t.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` for component `,c.jsx(t.code,{children:`defineExpose`}),` integration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): ConstrHrefProps`}),` — Resolves string `,c.jsx(t.code,{children:`to`}),` and objects with `,c.jsx(t.code,{children:`path`}),` using `,c.jsx(t.code,{children:`router.resolve(to).href`}),` or falls back to `,c.jsx(t.code,{children:`props.href`}),` when the router is unavailable. Returns `,c.jsx(t.code,{children:`RouterItemRef.rawToHref(to)`}),` for a named route object and `,c.jsx(t.code,{children:`{ href: this.props?.href }`}),` for other inputs.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`event-handlers`,children:`Event Handlers`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Handles mouse clicks (and forwarded keyboard activations): cancels default behavior when disabled or when a link is unavailable (readonly, loading), emits custom `,c.jsx(t.code,{children:`options`}),` directly when provided, performs `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` when active, yields to matching native `,c.jsx(t.code,{children:`<a href>`}),` targets, or resolves `,c.jsx(t.code,{children:`data-event-type`}),` and emits `,c.jsx(t.code,{children:`click`}),` and `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Native mouse event (or forwarded keyboard event).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Optional pre-built payload bypassing automatic router/target resolution.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(t.h4,{id:`onkeydown`,children:c.jsx(t.code,{children:`onKeydown`})}),`
`,c.jsxs(t.p,{children:[`Handles keyboard activation on non-native interactive elements: returns early if disabled or targeting a matching native `,c.jsx(t.code,{children:`<a href>`}),`, and forwards `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` presses (outside IME composition) to `,c.jsx(t.code,{children:`onClick`}),` while preventing default scrolling/submission. Keys pressed in an `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`button`}),`, link, or `,c.jsx(t.code,{children:`contenteditable`}),` element nested inside the listening element are ignored, so these controls keep their native behavior.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: KeyboardEvent`}),` — Native keyboard event.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Optional payload forwarded to `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(t.h3,{id:`forwarding-child-events`,children:`Forwarding Child Events`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClickTo(options: EventClickValue): void`}),` — Re-emits route navigation performed by a child component as `,c.jsx(t.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Returns the handlers to bind to a child component so that its click and route navigation are re-emitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Re-emits a child click as `,c.jsx(t.code,{children:`<name>`}),` and `,c.jsx(t.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Re-emits child route navigation as `,c.jsx(t.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Navigation target passed to `,c.jsx(t.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`href?: string`}),` — Static URL used for native link binding and nested anchor matching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: EventClickValue['value']`}),` — Primary payload value returned in events and `,c.jsx(t.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: EventClickValue['detail']`}),` — Additional payload metadata (`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: number | string`}),` — Fallback identifier returned when `,c.jsx(t.code,{children:`props.value`}),` is `,c.jsx(t.code,{children:`undefined`}),` or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Resolved `,c.jsx(t.code,{children:`data-event-type`}),` attribute value or `,c.jsx(t.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: any`}),` — Resolved event value (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: Record<string, any> | undefined`}),` — Optional event metadata from `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Full click event including the original DOM event and payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clickLite: [value: EventClickValue]`}),` — Lightweight click event carrying only the standardized payload.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Exposes the resolved component value or index.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Exposes `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`EventClickInclude`}),` is typically registered inside `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` `,c.jsx(t.code,{children:`constructorItems`}),` alongside `,c.jsx(t.code,{children:`EnabledInclude`}),` so activity checks remain lazy and decoupled:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    }
  }

  get binds() {
    return {
      ...this.i('event').binds
    }
  }

  get expose() {
    return {
      ...this.i('event').expose
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};