import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isEventStopped - Check if event was stopped`}),`
`,c.jsx(t.h1,{id:`iseventstopped`,children:c.jsx(t.code,{children:`isEventStopped`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a DOM event has already been stopped externally via `,c.jsx(t.code,{children:`defaultPrevented`}),` or via `,c.jsx(t.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Unlike checking `,c.jsx(t.code,{children:`event.defaultPrevented`}),` alone, `,c.jsx(t.code,{children:`isEventStopped`}),` also returns `,c.jsx(t.code,{children:`true`}),` for non-cancelable events (such as `,c.jsx(t.code,{children:`input`}),` or `,c.jsx(t.code,{children:`animationstart`}),`) that were passed to `,c.jsx(t.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — the DOM event instance to check; omitted or nullish values return `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the event was stopped or prevented, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isSpecialInput(event)) {
    eventStopPropagation(event)
  }
})

input.addEventListener('input', (event) => {
  if (isEventStopped(event)) {
    return
  }

  console.log('Standard input processing')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};