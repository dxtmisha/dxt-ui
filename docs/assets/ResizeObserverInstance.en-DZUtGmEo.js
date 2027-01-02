import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ResizeObserverInstance - Shared size observer`}),`
`,c.jsx(t.h1,{id:`resizeobserverinstance-class`,children:`ResizeObserverInstance Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ResizeObserverInstance`}),` class is an `,c.jsxs(t.strong,{children:[`SSR-safe manager that shares one `,c.jsx(t.code,{children:`ResizeObserver`})]}),` between subscribers. Updates are flushed once per animation frame in separate read and write phases to avoid layout thrashing.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): ResizeObserverInstance`}),` — shared instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — subscribe to and unsubscribe from an element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — brings the tracked elements to the new set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — removes the subscriber from all elements.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cancel(subscriber)`}),` — removes the subscriber from the pending queue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnect()`}),` — disconnects the observer and clears the queue.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`subscriber`,children:`Subscriber`}),`
`,c.jsxs(t.p,{children:[`A `,c.jsx(t.code,{children:`ResizeObserverBatchItem`}),` has `,c.jsx(t.code,{children:`measure(): boolean`}),` for reading the DOM and `,c.jsx(t.code,{children:`apply(): void`}),` for writing the result.`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

let width = 0

const subscriber = {
  measure: () => {
    width = element.clientWidth
    return true
  },
  apply: () => element.style.setProperty('--width', \`\${width}px\`)
}

const observer = ResizeObserverInstance.getInstance()

observer.observe(element, subscriber)
observer.unobserve(element, subscriber)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};