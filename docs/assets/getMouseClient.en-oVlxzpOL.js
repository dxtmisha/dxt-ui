import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getMouseClient - Get X and Y coordinates of an event`}),`
`,c.jsx(n.h1,{id:`getmouseclient`,children:c.jsx(n.code,{children:`getMouseClient`})}),`
`,c.jsx(n.p,{children:`Extracts the X and Y coordinates of the pointer (mouse or touch) relative to the visible area of the browser window (viewport) from the event object.`}),`
`,c.jsxs(n.p,{children:[`The function handles both standard mouse events (`,c.jsx(n.code,{children:`MouseEvent`}),`) and touch events (`,c.jsx(n.code,{children:`TouchEvent`}),`), providing a unified interface (returning an `,c.jsx(n.code,{children:`ImageCoordinator`}),` object containing `,c.jsx(n.code,{children:`x`}),` and `,c.jsx(n.code,{children:`y`}),` properties). This is especially useful when creating drag-and-drop interfaces, sliders, and other interactive elements meant to work across different devices.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — The event object (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ImageCoordinator`}),` — An object containing `,c.jsx(n.code,{children:`x`}),` and `,c.jsx(n.code,{children:`y`}),` coordinate properties. If coordinates are not found in the event, it defaults to `,c.jsx(n.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Cursor is currently at X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Touch is currently at X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};