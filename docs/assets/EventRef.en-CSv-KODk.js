import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/EventRef - Reactive Event Manager`}),`
`,c.jsx(t.h1,{id:`eventref-class`,children:`EventRef Class`}),`
`,c.jsxs(t.p,{children:[`Reactive extension of `,c.jsx(t.code,{children:`EventItem`}),` for DOM or window listeners. Constructor target and control refs are watched for changes; an owning Vue effect scope stops listeners on disposal.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Target rebinding`}),` — active listeners move when the target ref changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit start`}),` — construction alone does not enable listening.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Inherited controls`}),` — chaining, multiple event types and custom detail are provided by `,c.jsx(t.code,{children:`EventItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Target element or selector.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Optional control element or selector for DOM presence checks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | string[] = ['click']`}),` — Event type or array; defaults to click.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Event callback receiving event and stored detail.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventOptions`}),` — Configuration options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: D`}),` — Custom event data.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`E`}),` is the target type, `,c.jsx(t.code,{children:`O`}),` the event type and `,c.jsx(t.code,{children:`D`}),` custom detail. Only the constructor target/control inputs accept refs; inherited setters accept unwrapped values. Watchers rebind after Vue’s next update. Outside an effect scope, call `,c.jsx(t.code,{children:`stop()`}),` manually. Control-element removal is checked when an event is handled. `,c.jsx(t.code,{children:`resize`}),` uses `,c.jsx(t.code,{children:`ResizeObserver`}),`; `,c.jsx(t.code,{children:`scroll-sync`}),` uses animation-frame scheduling.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`listener-control-inherited`,children:`Listener control (inherited)`}),`
`,c.jsx(t.h4,{id:`start`,children:c.jsx(t.code,{children:`start`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`start(): this`})}),`
`,c.jsx(t.p,{children:`Enables listening; repeated calls do not duplicate subscriptions.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(t.h4,{id:`stop`,children:c.jsx(t.code,{children:`stop`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`stop(): this`})}),`
`,c.jsx(t.p,{children:`Removes active listeners and observers; repeated calls are safe.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(t.p,{children:`Starts or stops according to the boolean argument.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activity: boolean`}),` — Requested listening state.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`reset(): this`})}),`
`,c.jsx(t.p,{children:`Rebinds an active listener and leaves an inactive listener stopped.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(t.h3,{id:`state-and-configuration-inherited`,children:`State and configuration (inherited)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Reports whether listening is enabled.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Returns the current resolved target.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Changes the target and resets active listeners.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Changes the element checked for DOM presence.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setType(type: string | string[]): this`}),` — Changes event types and resets active listeners.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Replaces the callback.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions(options?: EventOptions): this`}),` — Replaces listener options, rebinding if active.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setDetail(detail?: D): this`}),` — Replaces the detail passed as the callback’s second argument.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`dispatch-inherited`,children:`Dispatch (inherited)`}),`
`,c.jsx(t.h4,{id:`dispatch`,children:c.jsx(t.code,{children:`dispatch`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(t.p,{children:`Dispatches a CustomEvent for each configured type. Supplied detail becomes event.detail; the callback second argument remains the stored listener detail.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: D | undefined = this.detail`}),` — Custom event data.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};