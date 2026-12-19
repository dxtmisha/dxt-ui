import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/frame - Cyclic requestAnimationFrame`}),`
`,c.jsx(n.h1,{id:`frame`,children:c.jsx(n.code,{children:`frame`})}),`
`,c.jsxs(n.p,{children:[`A utility that cyclically calls `,c.jsx(n.code,{children:`requestAnimationFrame`}),` to perform frame-by-frame animation in the browser.`]}),`
`,c.jsx(n.p,{children:`It's useful for creating smooth animations because the browser automatically optimizes the frame rate (typically 60 FPS) and pauses the animation when the tab is inactive.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`SSR Behavior:`}),`
In non-DOM environments (such as SSR), `,c.jsx(n.code,{children:`requestAnimationFrame`}),` is not used. The function executes the `,c.jsx(n.code,{children:`callback`}),` once synchronously and immediately calls `,c.jsx(n.code,{children:`end`}),` (the loop via `,c.jsx(n.code,{children:`next`}),` is not started) to prevent stack overflow and thread blocking on the server.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — The function to call to update your animation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — A condition function. If it returns `,c.jsx(n.code,{children:`true`}),` (only in browser), the animation loop continues.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: () => void`}),` — A callback function that is executed once the animation loop ends.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};