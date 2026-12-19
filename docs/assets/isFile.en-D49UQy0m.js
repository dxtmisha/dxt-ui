import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFile - Check if value is a File`}),`
`,c.jsx(n.h1,{id:`isfile`,children:c.jsx(n.code,{children:`isFile`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is an instance of `,c.jsx(n.code,{children:`File`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Safely checks `,c.jsx(n.code,{children:`typeof File === 'function'`}),` before running `,c.jsx(n.code,{children:`value instanceof File`}),`, so it returns `,c.jsx(n.code,{children:`false`}),` without throwing in SSR or non-DOM environments where the global `,c.jsx(n.code,{children:`File`}),` constructor is unavailable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is File`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` is a `,c.jsx(n.code,{children:`File`}),` instance, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`File`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFile } from '@dxtmisha/functional-basic'

const file = new File(['hello'], 'doc.txt', { type: 'text/plain' })

console.log(isFile(file)) // true
console.log(isFile(new Blob(['hello']))) // false
console.log(isFile('doc.txt')) // false
console.log(isFile(null)) // false

// Use directly as a typed Array.prototype.filter predicate
const files: File[] = ['ignored', file, null].filter(isFile)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};