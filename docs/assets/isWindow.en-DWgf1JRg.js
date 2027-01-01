import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/isWindow - Check if object is Window`}),`
`,c.jsx(n.h1,{id:`iswindow`,children:c.jsx(n.code,{children:`isWindow`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is the global browser `,c.jsx(n.code,{children:`window`}),` object.`]}),`
`,c.jsxs(n.p,{children:[`First verifies via `,c.jsx(n.code,{children:`isDomRuntime()`}),` that the code is running in a DOM environment (preventing errors during Server-Side Rendering), and then compares `,c.jsx(n.code,{children:`element === window`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: E`}),` — The element or value to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`element is E & Window`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if running in a browser environment and `,c.jsx(n.code,{children:`element`}),` is strictly equal to `,c.jsx(n.code,{children:`window`}),`, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`E`}),` to `,c.jsx(n.code,{children:`E & Window`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isWindow } from '@dxtmisha/functional-basic'

// Valid window object
console.log(isWindow(window)) // true
console.log(isWindow(globalThis.window)) // true

// Other DOM nodes and values
console.log(isWindow(document)) // false
console.log(isWindow(document.body)) // false
console.log(isWindow({})) // false
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};