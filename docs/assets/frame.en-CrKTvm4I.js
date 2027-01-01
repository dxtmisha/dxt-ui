import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/frame - Cyclic requestAnimationFrame`}),`
`,c.jsx(t.h1,{id:`frame`,children:c.jsx(t.code,{children:`frame`})}),`
`,c.jsxs(t.p,{children:[`A utility that cyclically calls `,c.jsx(t.code,{children:`requestAnimationFrame`}),` to perform frame-by-frame animation in the browser.`]}),`
`,c.jsx(t.p,{children:`It's useful for creating smooth animations because the browser automatically optimizes the frame rate (typically 60 FPS) and pauses the animation when the tab is inactive.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`SSR Behavior:`}),`
In non-DOM environments (such as SSR), `,c.jsx(t.code,{children:`requestAnimationFrame`}),` is not used. The function executes the `,c.jsx(t.code,{children:`callback`}),` once synchronously and immediately calls `,c.jsx(t.code,{children:`end`}),` (the loop via `,c.jsx(t.code,{children:`next`}),` is not started) to prevent stack overflow and thread blocking on the server.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — The function to call to update your animation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — A condition function. If it returns `,c.jsx(t.code,{children:`true`}),` (only in browser), the animation loop continues.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: () => void`}),` — A callback function that is executed once the animation loop ends.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

const element = document.getElementById('box')
let position = 0

// Animation: slide the box 1px per frame until position reaches 100
frame(
  // callback (update frame)
  () => {
    position += 1
    if (element) {
      element.style.transform = \`translateX(\${position}px)\`
    }
  },
  // next (should we continue?)
  () => position < 100,
  // end (when finished)
  () => console.log('Animation complete!')
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};