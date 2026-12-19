import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getMouseClientY - Get Y coordinate of an event`}),`
`,c.jsx(n.h1,{id:`getmouseclienty`,children:c.jsx(n.code,{children:`getMouseClientY`})}),`
`,c.jsx(n.p,{children:`Extracts the Y coordinate (vertical position) of the pointer (mouse or touch) relative to the visible area of the browser window (viewport) from the event object.`}),`
`,c.jsxs(n.p,{children:[`The function processes both standard mouse events (`,c.jsx(n.code,{children:`MouseEvent`}),`) and touch events (`,c.jsx(n.code,{children:`TouchEvent`}),`), giving priority to the `,c.jsx(n.code,{children:`clientY`}),` property. If `,c.jsx(n.code,{children:`clientY`}),` is not found directly on the event, it checks the first item of `,c.jsx(n.code,{children:`targetTouches`}),`, then `,c.jsx(n.code,{children:`touches`}),`, then `,c.jsx(n.code,{children:`changedTouches`}),`. The last fallback also supports `,c.jsx(n.code,{children:`touchend`}),`, when the active touch lists are empty.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — The event object (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — The Y coordinate of the cursor/touch. If not found, it returns `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClientY } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const y = getMouseClientY(event)
  console.log(\`The user clicked \${y}px away from the top edge of the window\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};