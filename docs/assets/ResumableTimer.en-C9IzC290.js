import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ResumableTimer - Pausable Timer`}),`
`,c.jsx(t.h1,{id:`resumabletimer-class`,children:`ResumableTimer Class`}),`
`,c.jsx(t.p,{children:`A class for creating a timer that can be paused, resumed, reset, and cleared. It is useful for UI elements that need to track elapsed time even when interrupted, such as progress bars, auto-closing notifications, or slides.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pause & Resume`}),` — preserve the remaining delay and continue later; callback timing depends on the runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Completion Tracking`}),` — explicitly tracks if the timer has finished its execution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Robust Logic`}),` — handles edge cases like resuming when time has already elapsed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Interface`}),` — methods return `,c.jsx(t.code,{children:`this`}),`, allowing for method chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the constructor `,c.jsx(t.code,{children:`ResumableTimer(callback, delay, blockStart)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FunctionVoid`}),` — the function to be called after the delay.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay: number = 320`}),` — delay in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blockStart: boolean = false`}),` — if true, the timer will not start immediately.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResumableTimer } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resume(): this`}),` — Starts or resumes the timer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pause(): this`}),` — Pauses the timer and calculates the remaining time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Completely clears the current state and restarts the timer with the original delay.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Completely stops the timer and resets all internal states.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`When `,c.jsx(t.code,{children:`delay <= 0`}),`, the callback runs synchronously on start. After completion, `,c.jsx(t.code,{children:`resume()`}),` does nothing; `,c.jsx(t.code,{children:`reset()`}),` starts a full new interval. After `,c.jsx(t.code,{children:`clear()`}),`, the next `,c.jsx(t.code,{children:`resume()`}),` also uses the full original delay.`]}),`
`,c.jsxs(t.p,{children:[`The class does not access the DOM and can schedule timers in both browser and server runtimes. The owner calls `,c.jsx(t.code,{children:`clear()`}),` when its work ends, for example when a component unmounts.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};