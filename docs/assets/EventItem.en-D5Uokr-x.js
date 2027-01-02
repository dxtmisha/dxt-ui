import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/EventItem - Advanced Event Management`}),`
`,c.jsx(t.h1,{id:`eventitem-class`,children:`EventItem Class`}),`
`,c.jsxs(t.p,{children:[`A powerful wrapper for managing event listeners on DOM elements or the `,c.jsx(t.code,{children:`window`}),` object. The class simplifies working with the event lifecycle (add, remove, toggle), supports automatic checking of the element's presence in the DOM, and provides built-in optimization for heavy events such as `,c.jsx(t.code,{children:`resize`}),` and `,c.jsx(t.code,{children:`scroll`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Management`}),` — convenient `,c.jsx(t.code,{children:`start`}),`, `,c.jsx(t.code,{children:`stop`}),`, `,c.jsx(t.code,{children:`toggle`}),`, and `,c.jsx(t.code,{children:`reset`}),` methods to control event listening.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DOM Safety`}),` — automatic `,c.jsx(t.code,{children:`isInDom`}),` check before executing the handler (a control element can be configured).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ResizeObserver Support`}),` — built-in handling of the `,c.jsx(t.code,{children:`resize`}),` event for any HTML elements via a modern API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scroll Optimization`}),` — a special `,c.jsx(t.code,{children:`scroll-sync`}),` event type using `,c.jsx(t.code,{children:`requestAnimationFrame`}),` for high performance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chaining and Flexibility`}),` — support for call chaining and dynamic changing of the target, type, or event handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Data`}),` — the ability to pass and dispatch custom data via `,c.jsx(t.code,{children:`CustomEvent`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the constructor `,c.jsx(t.code,{children:`EventItem(elementSelector, type, listener, options, detail)`}),`.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(t.p,{children:`To ensure strict typing, the class supports the following generics:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`E extends ElementOrWindow = ElementOrWindow`}),` — The type of element on which events are listened.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`O extends Event = Event`}),` — The type of the event object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`D extends Record<string, unknown> = Record<string, unknown>`}),` — The structure of additional data.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelector?: ElementOrString<E> | null`}),` — the target element on which the listener is attached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | string[] = ['click']`}),` — event type, array of types, or special types (`,c.jsx(t.code,{children:`'resize'`}),`, `,c.jsx(t.code,{children:`'scroll-sync'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: EventListenerDetail<O, D>`}),` — the event handler function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventOptions`}),` — standard `,c.jsx(t.code,{children:`addEventListener`}),` options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: D`}),` — custom data that will be available in the handler.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Basic initialization
const myEvent = new EventItem(
  '.my-button', 
  'click', 
  (event) => console.log('Event triggered:', event.type)
)

// 2. Using generics for strict typing
type MyData = { id: number }
const customEvent = new EventItem<Window, MouseEvent, MyData>(
  window,
  'mousedown',
  (event, detail) => {
    console.log('Window click, data ID:', detail?.id)
  },
  { passive: true },
  { id: 42 }
)

// 3. Activating listening
myEvent.start()
customEvent.start()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Checks if event listening is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Returns the current target element.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(t.p,{children:[`All methods in this group support chaining and automatically call `,c.jsx(t.code,{children:`reset()`}),` if the event is active.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setDetail(detail?: D): this`}),` — Changes the custom event data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setElement(elementSelector?: ElementOrString<E> | null): this`}),` — Changes the target element (restarts listening if active).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC> | null): this`}),` — Sets the control element (if it is not in the DOM, the event will not fire).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setListener(listener?: EventListenerDetail<O, D>): this`}),` — Changes the handler function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: EventOptions): this`}),` — Changes the listener parameters (restarts listening if active).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setType(type: string | string[]): this`}),` — Changes the event type (restarts listening if active).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start(): this`}),` — Starts event listening.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): this`}),` — Stops event listening.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggle(activity: boolean): this`}),` — Enables or disables listening depending on the flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Restarts the event (useful after changing settings).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dispatch(detail?: D): this`}),` — Triggers the event on the target element with data transfer.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`elementorwindow`,children:c.jsx(t.code,{children:`ElementOrWindow`})}),`
`,c.jsxs(t.p,{children:[`Element on which an event can be attached: `,c.jsx(t.code,{children:`HTMLElement | SVGElement | Element | Window`}),`.`]}),`
`,c.jsx(t.h4,{id:`elementorstringe`,children:c.jsx(t.code,{children:`ElementOrString<E>`})}),`
`,c.jsxs(t.p,{children:[`Type for passing an element or its selector: `,c.jsx(t.code,{children:`E | string`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventlistenerdetailo-d`,children:c.jsx(t.code,{children:`EventListenerDetail<O, D>`})}),`
`,c.jsxs(t.p,{children:[`Event listener function: `,c.jsx(t.code,{children:`(event: O, detail?: D) => void`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventoptions`,children:c.jsx(t.code,{children:`EventOptions`})}),`
`,c.jsxs(t.p,{children:[`Listening options: `,c.jsx(t.code,{children:`AddEventListenerOptions | boolean | undefined`}),`.`]}),`
`,c.jsx(t.h4,{id:`eventactivityiteme`,children:c.jsx(t.code,{children:`EventActivityItem<E>`})}),`
`,c.jsx(t.p,{children:`Internal interface for tracking active listeners.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: E | undefined`}),` — Target element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Event type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: (event: any) => void`}),` — Active function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`observer?: ResizeObserver`}),` — Observer instance (for `,c.jsx(t.code,{children:`resize`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`special-events`,children:`Special Events`}),`
`,c.jsx(t.h3,{id:`resize`,children:c.jsx(t.code,{children:`resize`})}),`
`,c.jsxs(t.p,{children:[`If the event type is set to `,c.jsx(t.code,{children:`resize`}),`, the class automatically uses `,c.jsx(t.code,{children:`ResizeObserver`}),` to track changes in the size of the element (even if it is not `,c.jsx(t.code,{children:`window`}),`).`]}),`
`,c.jsx(t.h3,{id:`scroll-sync`,children:c.jsx(t.code,{children:`scroll-sync`})}),`
`,c.jsxs(t.p,{children:[`A special type for optimized scrolling. Internally uses `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, preventing unnecessary handler calls and increasing performance.`]}),`
`,c.jsx(t.p,{children:`A queued frame calls the handler only for the listener activation that scheduled it. Switching the target discards pending events from the old target.`}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`dynamic-element-switching`,children:`Dynamic Element Switching`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const tracker = new EventItem('.item-1', 'mousemove', (e) => {
  console.log('Coordinates:', e.clientX)
})

tracker.start()

// ... switch to another element later
tracker.setElement('.item-2')
`})}),`
`,c.jsx(t.h3,{id:`using-customevent-with-data`,children:`Using CustomEvent with Data`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const emitter = new EventItem(window, 'my-custom-event')

emitter.setListener((e, detail) => {
  console.log('Data received:', e.detail) // data from CustomEvent
})

emitter.start()

// Dispatch event
emitter.dispatch({ userId: 123, action: 'refresh' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};