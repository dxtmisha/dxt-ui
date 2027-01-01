import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Async & Timers/sleep - Timeout delay`}),`
`,c.jsx(r.h1,{id:`sleep`,children:c.jsx(r.code,{children:`sleep`})}),`
`,c.jsx(r.p,{children:`Pause execution for a specified number of milliseconds.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`ms: number`}),` — The number of milliseconds to pause execution.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`Promise<void>`}),` — A promise that resolves after the specified delay.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { sleep } from '@dxtmisha/functional-basic'

async function performTask() {
  console.log('Task started')
  // Wait for 2 seconds
  await sleep(2000)
  console.log('Task resumed after 2 seconds')
}

performTask()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};