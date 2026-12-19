import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/EventRef - Reactive Event Manager`}),`
`,c.jsx(n.h1,{id:`eventref-class`,children:`EventRef Class`}),`
`,c.jsxs(n.p,{children:[`Reactive extension of `,c.jsx(n.code,{children:`EventItem`}),` for DOM or window listeners. Constructor target and control refs are watched for changes; an owning Vue effect scope stops listeners on disposal.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Target rebinding`}),` — active listeners move when the target ref changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit start`}),` — construction alone does not enable listening.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inherited controls`}),` — chaining, multiple event types and custom detail are provided by `,c.jsx(n.code,{children:`EventItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Target element or selector.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Optional control element or selector for DOM presence checks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — Event type or array; defaults to click.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Event callback receiving event and stored detail.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — Configuration options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — Custom event data.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`E`}),` is the target type, `,c.jsx(n.code,{children:`O`}),` the event type and `,c.jsx(n.code,{children:`D`}),` custom detail. Only the constructor target/control inputs accept refs; inherited setters accept unwrapped values. Watchers rebind after Vue’s next update. Outside an effect scope, call `,c.jsx(n.code,{children:`stop()`}),` manually. Control-element removal is checked when an event is handled. `,c.jsx(n.code,{children:`resize`}),` uses `,c.jsx(n.code,{children:`ResizeObserver`}),`; `,c.jsx(n.code,{children:`scroll-sync`}),` uses animation-frame scheduling.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`listener-control-inherited`,children:`Listener control (inherited)`}),`
`,c.jsx(n.h4,{id:`start`,children:c.jsx(n.code,{children:`start`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`start(): this`})}),`
`,c.jsx(n.p,{children:`Enables listening; repeated calls do not duplicate subscriptions.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(n.h4,{id:`stop`,children:c.jsx(n.code,{children:`stop`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`stop(): this`})}),`
`,c.jsx(n.p,{children:`Removes active listeners and observers; repeated calls are safe.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(n.h4,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(n.p,{children:`Starts or stops according to the boolean argument.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activity: boolean`}),` — Requested listening state.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`reset(): this`})}),`
`,c.jsx(n.p,{children:`Rebinds an active listener and leaves an inactive listener stopped.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(n.h3,{id:`state-and-configuration-inherited`,children:`State and configuration (inherited)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Reports whether listening is enabled.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Returns the current resolved target.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Changes the target and resets active listeners.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Changes the element checked for DOM presence.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Changes event types and resets active listeners.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Replaces the callback.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Replaces listener options, rebinding if active.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Replaces the detail passed as the callback’s second argument.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`dispatch-inherited`,children:`Dispatch (inherited)`}),`
`,c.jsx(n.h4,{id:`dispatch`,children:c.jsx(n.code,{children:`dispatch`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(n.p,{children:`Dispatches a CustomEvent for each configured type. Supplied detail becomes event.detail; the callback second argument remains the stored listener detail.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: D | undefined = this.detail`}),` — Custom event data.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — The current instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};