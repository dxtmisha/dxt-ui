import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getMouseClientX - Get X coordinate of an event`}),`
`,c.jsx(t.h1,{id:`getmouseclientx`,children:c.jsx(t.code,{children:`getMouseClientX`})}),`
`,c.jsx(t.p,{children:`Extracts the X coordinate (horizontal position) of the pointer (mouse or touch) relative to the visible area of the browser window (viewport) from the event object.`}),`
`,c.jsxs(t.p,{children:[`The function processes both standard mouse events (`,c.jsx(t.code,{children:`MouseEvent`}),`) and touch events (`,c.jsx(t.code,{children:`TouchEvent`}),`), giving priority to the `,c.jsx(t.code,{children:`clientX`}),` property. If `,c.jsx(t.code,{children:`clientX`}),` is not found directly on the event, it checks the first touch in `,c.jsx(t.code,{children:`targetTouches`}),`, `,c.jsx(t.code,{children:`touches`}),`, and `,c.jsx(t.code,{children:`changedTouches`}),`, in that order. The `,c.jsx(t.code,{children:`changedTouches`}),` fallback supports `,c.jsx(t.code,{children:`touchend`}),` events when no active touches remain. An omitted or null event returns `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — The event object (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — The X coordinate of the cursor/touch. If not found, it returns `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClientX } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const x = getMouseClientX(event)
  console.log(\`The user clicked \${x}px away from the left edge of the window\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};