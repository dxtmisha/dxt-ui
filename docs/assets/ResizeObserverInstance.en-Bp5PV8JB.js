import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ResizeObserverInstance - Shared size observer`}),`
`,c.jsx(n.h1,{id:`resizeobserverinstance-class`,children:`ResizeObserverInstance Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ResizeObserverInstance`}),` class is an `,c.jsxs(n.strong,{children:[`SSR-safe manager that shares one `,c.jsx(n.code,{children:`ResizeObserver`})]}),` between subscribers. Updates are flushed once per animation frame in separate read and write phases to avoid layout thrashing.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): ResizeObserverInstance`}),` — shared instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — subscribe to and unsubscribe from an element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — brings the tracked elements to the new set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — removes the subscriber from all elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cancel(subscriber)`}),` — removes the subscriber from the pending queue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnect()`}),` — disconnects the observer and clears the queue.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`subscriber`,children:`Subscriber`}),`
`,c.jsxs(n.p,{children:[`A `,c.jsx(n.code,{children:`ResizeObserverBatchItem`}),` has `,c.jsx(n.code,{children:`measure(): boolean`}),` for reading the DOM and `,c.jsx(n.code,{children:`apply(): void`}),` for writing the result.`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};