import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/eventStopPropagation - Stop event propagation`}),`
`,c.jsx(n.h1,{id:`eventstoppropagation`,children:c.jsx(n.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(n.p,{children:[`Stops the further propagation of an event in the DOM tree (bubbling / capturing), cancels the browser's default action, and registers the event as stopped for `,c.jsx(n.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(n.p,{children:[`The function wraps calling `,c.jsx(n.code,{children:`event.preventDefault()`}),`, `,c.jsx(n.code,{children:`event.stopPropagation()`}),`, and marks the event object in an internal `,c.jsx(n.code,{children:`WeakSet`}),` so `,c.jsx(n.code,{children:`isEventStopped(event)`}),` returns `,c.jsx(n.code,{children:`true`}),` even for non-cancelable events.`]}),`
`,c.jsxs(n.p,{children:[`It safely ignores `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),`. Default prevention follows native event rules: it has no effect for non-cancelable events or passive listeners. Other listeners on the same target are still allowed to run.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — The DOM event instance to stop; omitted or nullish values are ignored.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Will cancel the navigation to the link and stop the click from bubbling to parents
  eventStopPropagation(event)
  console.log('Click intercepted!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};