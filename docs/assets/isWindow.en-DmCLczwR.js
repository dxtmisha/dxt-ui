import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isWindow - Check if object is Window`}),`
`,c.jsx(t.h1,{id:`iswindow`,children:c.jsx(t.code,{children:`isWindow`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the provided value is the global browser `,c.jsx(t.code,{children:`window`}),` object.`]}),`
`,c.jsxs(t.p,{children:[`First verifies via `,c.jsx(t.code,{children:`isDomRuntime()`}),` that the code is running in a DOM environment (preventing errors during Server-Side Rendering), and then compares `,c.jsx(t.code,{children:`element === window`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: E`}),` — The element or value to check.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`element is E & Window`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Returns `,c.jsx(t.code,{children:`true`}),` if running in a browser environment and `,c.jsx(t.code,{children:`element`}),` is strictly equal to `,c.jsx(t.code,{children:`window`}),`, otherwise `,c.jsx(t.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`E`}),` to `,c.jsx(t.code,{children:`E & Window`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isWindow } from '@dxtmisha/functional-basic'

// Valid window object
console.log(isWindow(window)) // true
console.log(isWindow(globalThis.window)) // true

// Other DOM nodes and values
console.log(isWindow(document)) // false
console.log(isWindow(document.body)) // false
console.log(isWindow({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};