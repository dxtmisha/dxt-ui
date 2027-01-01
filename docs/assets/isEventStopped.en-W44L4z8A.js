import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/isEventStopped - Check if event was stopped`}),`
`,c.jsx(n.h1,{id:`iseventstopped`,children:c.jsx(n.code,{children:`isEventStopped`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a DOM event has already been stopped externally via `,c.jsx(n.code,{children:`defaultPrevented`}),` or via `,c.jsx(n.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Unlike checking `,c.jsx(n.code,{children:`event.defaultPrevented`}),` alone, `,c.jsx(n.code,{children:`isEventStopped`}),` also returns `,c.jsx(n.code,{children:`true`}),` for non-cancelable events (such as `,c.jsx(n.code,{children:`input`}),` or `,c.jsx(n.code,{children:`animationstart`}),`) that were passed to `,c.jsx(n.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — the DOM event instance to check; omitted or nullish values return `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the event was stopped or prevented, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};