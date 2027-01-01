import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/EventClickInclude - Click, Keyboard & Router Event Handler`}),`
`,c.jsx(n.h1,{id:`eventclickinclude-class`,children:`EventClickInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`EventClickInclude`}),` class is a `,c.jsx(n.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` responsible for unified pointer click handling, keyboard activation (`,c.jsx(n.code,{children:`Enter`}),` and `,c.jsx(n.code,{children:`Space`}),`), router navigation via `,c.jsx(n.code,{children:`RouterItemRef`}),`, native `,c.jsx(n.code,{children:`<a>`}),` href resolution, and emitting standardized `,c.jsx(n.code,{children:`click`}),` and `,c.jsx(n.code,{children:`clickLite`}),` events.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Element Bindings`}),` — `,c.jsx(n.code,{children:`binds`}),` aggregates `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`onClick`}),`, and `,c.jsx(n.code,{children:`onKeydown`}),` into a single object ready to spread onto interactive root elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Router & Link Resolution`}),` — `,c.jsx(n.code,{children:`href`}),` uses Vue Router to resolve nonempty strings, objects with `,c.jsx(n.code,{children:`path`}),`, and named routes. A string or path destination uses `,c.jsx(n.code,{children:`props.href`}),` as a fallback when the router is unavailable. `,c.jsx(n.code,{children:`onClick`}),` delegates active `,c.jsx(n.code,{children:`to`}),` navigation to `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` and calls `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Anchor Guard`}),` — `,c.jsx(n.code,{children:`isTargetHref`}),` detects clicks or keyboard activations targeting an `,c.jsx(n.code,{children:`<a>`}),` element whose `,c.jsx(n.code,{children:`href`}),` matches `,c.jsx(n.code,{children:`props.href`}),` (when `,c.jsx(n.code,{children:`props.to`}),` is absent) so native link behavior proceeds without duplicate custom emits.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Activity & Readonly Awareness`}),` — lazily evaluates the `,c.jsx(n.code,{children:`enabled`}),` callback (`,c.jsx(n.code,{children:`EnabledInclude`}),`) on every interaction, blocking disabled elements (`,c.jsx(n.code,{children:`preventDefault()`}),`) while still allowing `,c.jsx(n.code,{children:`icon-trailing`}),` clicks in readonly mode (`,c.jsx(n.code,{children:`!isDisabled`}),` and `,c.jsx(n.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Value & Target Type Extraction`}),` — resolves `,c.jsx(n.code,{children:`data-event-type`}),` from the closest ancestor element (defaulting to `,c.jsx(n.code,{children:`'click'`}),`) and preserves falsy values (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`) via nullish coalescing (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IME-Safe Keyboard Handling`}),` — `,c.jsx(n.code,{children:`onKeydown`}),` delegates to `,c.jsx(n.code,{children:`isEnter(event)`}),`, automatically ignoring `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` presses while `,c.jsx(n.code,{children:`event.isComposing`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the click event helper with optional component properties, a lazy activity-state getter, and an event emitter callback.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: EventClickProps`}),` — Optional component properties containing `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`detail`}),`, and `,c.jsx(n.code,{children:`index`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Optional lazy callback returning the active `,c.jsx(n.code,{children:`EnabledInclude`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Optional component emitter function used to trigger `,c.jsx(n.code,{children:`click`}),` and `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`EventClickInclude`}),` — Initialized click event handler instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Returns `,c.jsx(n.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` for binding onto the root element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): EventClickExpose`}),` — Returns `,c.jsx(n.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` for component `,c.jsx(n.code,{children:`defineExpose`}),` integration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): ConstrHrefProps`}),` — Resolves string `,c.jsx(n.code,{children:`to`}),` and objects with `,c.jsx(n.code,{children:`path`}),` using `,c.jsx(n.code,{children:`router.resolve(to).href`}),` or falls back to `,c.jsx(n.code,{children:`props.href`}),` when the router is unavailable. Returns `,c.jsx(n.code,{children:`RouterItemRef.rawToHref(to)`}),` for a named route object and `,c.jsx(n.code,{children:`{ href: this.props?.href }`}),` for other inputs.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`event-handlers`,children:`Event Handlers`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Handles mouse clicks (and forwarded keyboard activations): cancels default behavior when disabled or when a link is unavailable (readonly, loading), emits custom `,c.jsx(n.code,{children:`options`}),` directly when provided, performs `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` when active, yields to matching native `,c.jsx(n.code,{children:`<a href>`}),` targets, or resolves `,c.jsx(n.code,{children:`data-event-type`}),` and emits `,c.jsx(n.code,{children:`click`}),` and `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Native mouse event (or forwarded keyboard event).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Optional pre-built payload bypassing automatic router/target resolution.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(n.h4,{id:`onkeydown`,children:c.jsx(n.code,{children:`onKeydown`})}),`
`,c.jsxs(n.p,{children:[`Handles keyboard activation on non-native interactive elements: returns early if disabled or targeting a matching native `,c.jsx(n.code,{children:`<a href>`}),`, and forwards `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` presses (outside IME composition) to `,c.jsx(n.code,{children:`onClick`}),` while preventing default scrolling/submission. Keys pressed in an `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`button`}),`, link, or `,c.jsx(n.code,{children:`contenteditable`}),` element nested inside the listening element are ignored, so these controls keep their native behavior.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: KeyboardEvent`}),` — Native keyboard event.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Optional payload forwarded to `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(n.h3,{id:`forwarding-child-events`,children:`Forwarding Child Events`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClickTo(options: EventClickValue): void`}),` — Re-emits route navigation performed by a child component as `,c.jsx(n.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Returns the handlers to bind to a child component so that its click and route navigation are re-emitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Re-emits a child click as `,c.jsx(n.code,{children:`<name>`}),` and `,c.jsx(n.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Re-emits child route navigation as `,c.jsx(n.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Navigation target passed to `,c.jsx(n.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`href?: string`}),` — Static URL used for native link binding and nested anchor matching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: EventClickValue['value']`}),` — Primary payload value returned in events and `,c.jsx(n.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: EventClickValue['detail']`}),` — Additional payload metadata (`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: number | string`}),` — Fallback identifier returned when `,c.jsx(n.code,{children:`props.value`}),` is `,c.jsx(n.code,{children:`undefined`}),` or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Resolved `,c.jsx(n.code,{children:`data-event-type`}),` attribute value or `,c.jsx(n.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: any`}),` — Resolved event value (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: Record<string, any> | undefined`}),` — Optional event metadata from `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Full click event including the original DOM event and payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clickLite: [value: EventClickValue]`}),` — Lightweight click event carrying only the standardized payload.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Exposes the resolved component value or index.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Exposes `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EventClickInclude`}),` is typically registered inside `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` `,c.jsx(n.code,{children:`constructorItems`}),` alongside `,c.jsx(n.code,{children:`EnabledInclude`}),` so activity checks remain lazy and decoupled:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};