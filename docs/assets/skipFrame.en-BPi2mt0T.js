import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/skipFrame - Skip animation frames`}),`
`,c.jsx(t.h1,{id:`skipframe`,children:c.jsx(t.code,{children:`skipFrame`})}),`
`,c.jsxs(t.p,{children:[`An asynchronous utility that skips the specified number of animation frames (`,c.jsx(t.code,{children:`requestAnimationFrame`}),`) or executes a callback within them.`]}),`
`,c.jsx(t.p,{children:`It is useful for waiting for DOM updates and browser repaints before executing subsequent operations (e.g., measuring element dimensions or preparing rendering), as well as running code on a specific animation frame.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`SSR Behavior:`}),`
In non-DOM environments (such as SSR), `,c.jsx(t.code,{children:`requestAnimationFrame`}),` is not used. The function resolves immediately without calling `,c.jsx(t.code,{children:`requestAnimationFrame`}),` to prevent thread blocking on the server.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (() => T | Promise<T>) | null`}),` — Optional callback function to execute on the target animation frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`count?: number = 1`}),` — The number of animation frames to skip (default is `,c.jsx(t.code,{children:`1`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<T | void>`}),` — A promise resolving on the animation frame with the callback result (or `,c.jsx(t.code,{children:`undefined`}),` if no callback was provided).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { skipFrame } from '@dxtmisha/functional-basic'

// Wait for the next animation frame (1 frame by default)
await skipFrame()

// Skip multiple frames (e.g. 2 frames)
await skipFrame(undefined, 2)

// Execute a callback after skipping frames
const result = await skipFrame(() => {
  return document.getElementById('box')?.getBoundingClientRect()
}, 2)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};