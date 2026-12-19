import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/skipFrame - Skip animation frames`}),`
`,c.jsx(n.h1,{id:`skipframe`,children:c.jsx(n.code,{children:`skipFrame`})}),`
`,c.jsxs(n.p,{children:[`An asynchronous utility that skips the specified number of animation frames (`,c.jsx(n.code,{children:`requestAnimationFrame`}),`) or executes a callback within them.`]}),`
`,c.jsx(n.p,{children:`It is useful for waiting for DOM updates and browser repaints before executing subsequent operations (e.g., measuring element dimensions or preparing rendering), as well as running code on a specific animation frame.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`SSR Behavior:`}),`
In non-DOM environments (such as SSR), `,c.jsx(n.code,{children:`requestAnimationFrame`}),` is not used. The function resolves immediately without calling `,c.jsx(n.code,{children:`requestAnimationFrame`}),` to prevent thread blocking on the server.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Optional callback function to execute on the target animation frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`count?: number = 1`}),` — The number of animation frames to skip (default is `,c.jsx(n.code,{children:`1`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<T | void>`}),` — A promise resolving on the animation frame with the callback result (or `,c.jsx(n.code,{children:`undefined`}),` if no callback was provided).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { skipFrame } from '@dxtmisha/functional-basic'

// Wait for the next animation frame (1 frame by default)
await skipFrame()

// Skip multiple frames (e.g. 2 frames)
await skipFrame(undefined, 2)

// Execute a callback after skipping frames
const result = await skipFrame(() => {
  return document.getElementById('box')?.getBoundingClientRect()
}, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};