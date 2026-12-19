import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/EventItem - Advanced Event Management`}),`
`,c.jsx(n.h1,{id:`eventitem-class`,children:`EventItem Class`}),`
`,c.jsxs(n.p,{children:[`A powerful wrapper for managing event listeners on DOM elements or the `,c.jsx(n.code,{children:`window`}),` object. The class simplifies working with the event lifecycle (add, remove, toggle), supports automatic checking of the element's presence in the DOM, and provides built-in optimization for heavy events such as `,c.jsx(n.code,{children:`resize`}),` and `,c.jsx(n.code,{children:`scroll`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Management`}),` — convenient `,c.jsx(n.code,{children:`start`}),`, `,c.jsx(n.code,{children:`stop`}),`, `,c.jsx(n.code,{children:`toggle`}),`, and `,c.jsx(n.code,{children:`reset`}),` methods to control event listening.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DOM Safety`}),` — automatic `,c.jsx(n.code,{children:`isInDom`}),` check before executing the handler (a control element can be configured).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ResizeObserver Support`}),` — built-in handling of the `,c.jsx(n.code,{children:`resize`}),` event for any HTML elements via a modern API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scroll Optimization`}),` — a special `,c.jsx(n.code,{children:`scroll-sync`}),` event type using `,c.jsx(n.code,{children:`requestAnimationFrame`}),` for high performance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chaining and Flexibility`}),` — support for call chaining and dynamic changing of the target, type, or event handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Data`}),` — the ability to pass and dispatch custom data via `,c.jsx(n.code,{children:`CustomEvent`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the constructor `,c.jsx(n.code,{children:`EventItem(elementSelector, type, listener, options, detail)`}),`.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(n.p,{children:`To ensure strict typing, the class supports the following generics:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`E extends ElementOrWindow = ElementOrWindow`}),` — The type of element on which events are listened.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`O extends Event = Event`}),` — The type of the event object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`D extends Record<string, unknown> = Record<string, unknown>`}),` — The structure of additional data.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: ElementOrString<E> | null`}),` — the target element on which the listener is attached.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — event type, array of types, or special types (`,c.jsx(n.code,{children:`'resize'`}),`, `,c.jsx(n.code,{children:`'scroll-sync'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — the event handler function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — standard `,c.jsx(n.code,{children:`addEventListener`}),` options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — custom data that will be available in the handler.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Basic initialization
const myEvent = new EventItem(
  '.my-button', 
  'click', 
  (event) => console.log('Event triggered:', event.type)
)

// 2. Using generics for strict typing
interface MyData { id: number }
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Checks if event listening is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Returns the current target element.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(n.p,{children:[`All methods in this group support chaining and automatically call `,c.jsx(n.code,{children:`reset()`}),` if the event is active.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Changes the custom event data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E> | null): this`}),` — Changes the target element (restarts listening if active).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC> | null): this`}),` — Sets the control element (if it is not in the DOM, the event will not fire).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener(listener?: EventListenerDetail<O, D>): this`}),` — Changes the handler function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Changes the listener parameters (restarts listening if active).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Changes the event type (restarts listening if active).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Starts event listening.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): this`}),` — Stops event listening.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(activity: boolean): this`}),` — Enables or disables listening depending on the flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Restarts the event (useful after changing settings).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dispatch(detail?: D): this`}),` — Triggers the event on the target element with data transfer.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h4,{id:`elementorwindow`,children:c.jsx(n.code,{children:`ElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`Element on which an event can be attached: `,c.jsx(n.code,{children:`HTMLElement | SVGElement | Element | Window`}),`.`]}),`
`,c.jsx(n.h4,{id:`elementorstringe`,children:c.jsx(n.code,{children:`ElementOrString<E>`})}),`
`,c.jsxs(n.p,{children:[`Type for passing an element or its selector: `,c.jsx(n.code,{children:`E | string`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventlistenerdetailo-d`,children:c.jsx(n.code,{children:`EventListenerDetail<O, D>`})}),`
`,c.jsxs(n.p,{children:[`Event listener function: `,c.jsx(n.code,{children:`(event: O, detail?: D) => void`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventoptions`,children:c.jsx(n.code,{children:`EventOptions`})}),`
`,c.jsxs(n.p,{children:[`Listening options: `,c.jsx(n.code,{children:`AddEventListenerOptions | boolean | undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventactivityiteme`,children:c.jsx(n.code,{children:`EventActivityItem<E>`})}),`
`,c.jsx(n.p,{children:`Internal interface for tracking active listeners.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: E | undefined`}),` — Target element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Event type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: (event: any) => void`}),` — Active function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observer?: ResizeObserver`}),` — Observer instance (for `,c.jsx(n.code,{children:`resize`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`special-events`,children:`Special Events`}),`
`,c.jsx(n.h3,{id:`resize`,children:c.jsx(n.code,{children:`resize`})}),`
`,c.jsxs(n.p,{children:[`If the event type is set to `,c.jsx(n.code,{children:`resize`}),`, the class automatically uses `,c.jsx(n.code,{children:`ResizeObserver`}),` to track changes in the size of the element (even if it is not `,c.jsx(n.code,{children:`window`}),`).`]}),`
`,c.jsx(n.h3,{id:`scroll-sync`,children:c.jsx(n.code,{children:`scroll-sync`})}),`
`,c.jsxs(n.p,{children:[`A special type for optimized scrolling. Internally uses `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, preventing unnecessary handler calls and increasing performance.`]}),`
`,c.jsx(n.p,{children:`A queued frame calls the handler only for the listener activation that scheduled it. Switching the target discards pending events from the old target.`}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`dynamic-element-switching`,children:`Dynamic Element Switching`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const tracker = new EventItem('.item-1', 'mousemove', (e) => {
  console.log('Coordinates:', e.clientX)
})

tracker.start()

// ... switch to another element later
tracker.setElement('.item-2')
`})}),`
`,c.jsx(n.h3,{id:`using-customevent-with-data`,children:`Using CustomEvent with Data`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const emitter = new EventItem(window, 'my-custom-event')

emitter.setListener((e, detail) => {
  console.log('Data received:', e.detail) // data from CustomEvent
})

emitter.start()

// Dispatch event
emitter.dispatch({ userId: 123, action: 'refresh' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};