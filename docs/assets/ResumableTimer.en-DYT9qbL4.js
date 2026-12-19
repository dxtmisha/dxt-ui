import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/ResumableTimer - Pausable Timer`}),`
`,c.jsx(n.h1,{id:`resumabletimer-class`,children:`ResumableTimer Class`}),`
`,c.jsx(n.p,{children:`A class for creating a timer that can be paused, resumed, reset, and cleared. It is useful for UI elements that need to track elapsed time even when interrupted, such as progress bars, auto-closing notifications, or slides.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pause & Resume`}),` — preserve the remaining delay and continue later; callback timing depends on the runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Completion Tracking`}),` — explicitly tracks if the timer has finished its execution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Robust Logic`}),` — handles edge cases like resuming when time has already elapsed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Interface`}),` — methods return `,c.jsx(n.code,{children:`this`}),`, allowing for method chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the constructor `,c.jsx(n.code,{children:`ResumableTimer(callback, delay, blockStart)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: FunctionVoid`}),` — the function to be called after the delay.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay: number = 320`}),` — delay in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blockStart: boolean = false`}),` — if true, the timer will not start immediately.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ResumableTimer } from '@dxtmisha/functional-basic'

// 1. Basic initialization (starts immediately)
const timer = new ResumableTimer(() => {
  console.log('Timer finished!')
}, 5000)

// 2. Initialization without starting
const delayedTimer = new ResumableTimer(
  () => console.log('Task started!'),
  3000,
  true
)

delayedTimer.resume() // Start it manually
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resume(): this`}),` — Starts or resumes the timer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pause(): this`}),` — Pauses the timer and calculates the remaining time.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Completely clears the current state and restarts the timer with the original delay.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Completely stops the timer and resets all internal states.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`When `,c.jsx(n.code,{children:`delay <= 0`}),`, the callback runs synchronously on start. After completion, `,c.jsx(n.code,{children:`resume()`}),` does nothing; `,c.jsx(n.code,{children:`reset()`}),` starts a full new interval. After `,c.jsx(n.code,{children:`clear()`}),`, the next `,c.jsx(n.code,{children:`resume()`}),` also uses the full original delay.`]}),`
`,c.jsxs(n.p,{children:[`The class does not access the DOM and can schedule timers in both browser and server runtimes. The owner calls `,c.jsx(n.code,{children:`clear()`}),` when its work ends, for example when a component unmounts.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};