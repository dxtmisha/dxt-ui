import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Events & Input/getMouseClient - Get X and Y coordinates of an event`}),`
`,c.jsx(t.h1,{id:`getmouseclient`,children:c.jsx(t.code,{children:`getMouseClient`})}),`
`,c.jsx(t.p,{children:`Extracts the X and Y coordinates of the pointer (mouse or touch) relative to the visible area of the browser window (viewport) from the event object.`}),`
`,c.jsxs(t.p,{children:[`The function handles both standard mouse events (`,c.jsx(t.code,{children:`MouseEvent`}),`) and touch events (`,c.jsx(t.code,{children:`TouchEvent`}),`), providing a unified interface (returning an `,c.jsx(t.code,{children:`ImageCoordinator`}),` object containing `,c.jsx(t.code,{children:`x`}),` and `,c.jsx(t.code,{children:`y`}),` properties). This is especially useful when creating drag-and-drop interfaces, sliders, and other interactive elements meant to work across different devices.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — The event object (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ImageCoordinator`}),` — An object containing `,c.jsx(t.code,{children:`x`}),` and `,c.jsx(t.code,{children:`y`}),` coordinate properties. If coordinates are not found in the event, it defaults to `,c.jsx(t.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Cursor is currently at X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Touch is currently at X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};