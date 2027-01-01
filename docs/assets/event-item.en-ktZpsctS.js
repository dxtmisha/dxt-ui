import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/7. Event management`}),`
`,c.jsx(t.h1,{id:`event-management`,children:`Event management`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`EventItem`}),` class is an advanced wrapper for managing event listeners on DOM elements or the `,c.jsx(t.code,{children:`window`}),` object. It simplifies the entire event lifecycle, provides automatic monitoring of element existence in the DOM, and includes built-in optimizations for high-frequency events.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Initialization
const event = new EventItem('.my-button', 'click', () => {
  console.log('Button clicked!')
})

// 2. Lifecycle management
event.start()  // Start listening
event.stop()   // Stop listening
event.toggle(true) // Toggle state
`})}),`
`,c.jsx(t.h2,{id:`element-monitoring`,children:`Element Monitoring`}),`
`,c.jsxs(t.p,{children:[`One of the key features of `,c.jsx(t.code,{children:`EventItem`}),` is the automatic deactivation of an event if the target element (or control element) is removed from the DOM. This prevents memory leaks and errors in dynamic interfaces.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// The event will automatically stop if the .my-button element disappears from the DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(t.h2,{id:`performance-optimization`,children:`Performance Optimization`}),`
`,c.jsx(t.p,{children:`The class includes built-in optimization mechanisms for heavy events such as window resizing or scroll synchronization.`}),`
`,c.jsxs(t.h3,{id:`type-resize`,children:[`Type `,c.jsx(t.code,{children:`resize`})]}),`
`,c.jsxs(t.p,{children:[`Uses `,c.jsx(t.code,{children:`ResizeObserver`}),` instead of the standard `,c.jsx(t.code,{children:`resize`}),` event, allowing you to track the size change of a specific element, not just the entire window.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('New width:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(t.h3,{id:`type-scroll-sync`,children:[`Type `,c.jsx(t.code,{children:`scroll-sync`})]}),`
`,c.jsxs(t.p,{children:[`Optimizes scroll handling via `,c.jsx(t.code,{children:`requestAnimationFrame`}),`, preventing redundant handler calls and reducing CPU load.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Executes as smoothly as possible
})
`})}),`
`,c.jsx(t.h2,{id:`manual-event-dispatch`,children:`Manual Event Dispatch`}),`
`,c.jsxs(t.p,{children:[`You can manually trigger the event on the target element using the `,c.jsx(t.code,{children:`dispatch`}),` method. This is useful for programmatically simulating user actions.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Simulate a click
event.dispatch()

// Passing additional data (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Data:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};