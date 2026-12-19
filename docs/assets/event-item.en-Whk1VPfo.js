import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/7. Event management`}),`
`,c.jsx(n.h1,{id:`event-management`,children:`Event management`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`EventItem`}),` class is an advanced wrapper for managing event listeners on DOM elements or the `,c.jsx(n.code,{children:`window`}),` object. It simplifies the entire event lifecycle, provides automatic monitoring of element existence in the DOM, and includes built-in optimizations for high-frequency events.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Initialization
const event = new EventItem('.my-button', 'click', () => {
  console.log('Button clicked!')
})

// 2. Lifecycle management
event.start()  // Start listening
event.stop()   // Stop listening
event.toggle(true) // Toggle state
`})}),`
`,c.jsx(n.h2,{id:`element-monitoring`,children:`Element Monitoring`}),`
`,c.jsxs(n.p,{children:[`One of the key features of `,c.jsx(n.code,{children:`EventItem`}),` is the automatic deactivation of an event if the target element (or control element) is removed from the DOM. This prevents memory leaks and errors in dynamic interfaces.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// The event will automatically stop if the .my-button element disappears from the DOM
const event = new EventItem('.my-button', 'scroll', handler)
event.start()
`})}),`
`,c.jsx(n.h2,{id:`performance-optimization`,children:`Performance Optimization`}),`
`,c.jsx(n.p,{children:`The class includes built-in optimization mechanisms for heavy events such as window resizing or scroll synchronization.`}),`
`,c.jsxs(n.h3,{id:`type-resize`,children:[`Type `,c.jsx(n.code,{children:`resize`})]}),`
`,c.jsxs(n.p,{children:[`Uses `,c.jsx(n.code,{children:`ResizeObserver`}),` instead of the standard `,c.jsx(n.code,{children:`resize`}),` event, allowing you to track the size change of a specific element, not just the entire window.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const resizeEvent = new EventItem('.container', 'resize', (entry) => {
  console.log('New width:', entry.contentRect.width)
})
`})}),`
`,c.jsxs(n.h3,{id:`type-scroll-sync`,children:[`Type `,c.jsx(n.code,{children:`scroll-sync`})]}),`
`,c.jsxs(n.p,{children:[`Optimizes scroll handling via `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, preventing redundant handler calls and reducing CPU load.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const scrollEvent = new EventItem(window, 'scroll-sync', () => {
  // Executes as smoothly as possible
})
`})}),`
`,c.jsx(n.h2,{id:`manual-event-dispatch`,children:`Manual Event Dispatch`}),`
`,c.jsxs(n.p,{children:[`You can manually trigger the event on the target element using the `,c.jsx(n.code,{children:`dispatch`}),` method. This is useful for programmatically simulating user actions.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Simulate a click
event.dispatch()

// Passing additional data (detail)
const customEvent = new EventItem(window, 'my-event', (e, detail) => {
  console.log('Data:', detail)
})
customEvent.dispatch({ id: 123 })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};