import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/eventStopPropagation - Stop event propagation`}),`
`,c.jsx(t.h1,{id:`eventstoppropagation`,children:c.jsx(t.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(t.p,{children:[`Stops the further propagation of an event in the DOM tree (bubbling / capturing), cancels the browser's default action, and registers the event as stopped for `,c.jsx(t.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(t.p,{children:[`The function wraps calling `,c.jsx(t.code,{children:`event.preventDefault()`}),`, `,c.jsx(t.code,{children:`event.stopPropagation()`}),`, and marks the event object in an internal `,c.jsx(t.code,{children:`WeakSet`}),` so `,c.jsx(t.code,{children:`isEventStopped(event)`}),` returns `,c.jsx(t.code,{children:`true`}),` even for non-cancelable events.`]}),`
`,c.jsxs(t.p,{children:[`It safely ignores `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),`. Default prevention follows native event rules: it has no effect for non-cancelable events or passive listeners. Other listeners on the same target are still allowed to run.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — The DOM event instance to stop; omitted or nullish values are ignored.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Will cancel the navigation to the link and stop the click from bubbling to parents
  eventStopPropagation(event)
  console.log('Click intercepted!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};