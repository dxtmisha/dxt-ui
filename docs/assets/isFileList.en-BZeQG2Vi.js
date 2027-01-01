import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isFileList - Check if value is a FileList`}),`
`,c.jsx(n.h1,{id:`isfilelist`,children:c.jsx(n.code,{children:`isFileList`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the provided value is an instance of `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Safely checks `,c.jsx(n.code,{children:`typeof FileList === 'function'`}),` before running `,c.jsx(n.code,{children:`value instanceof FileList`}),`, so it returns `,c.jsx(n.code,{children:`false`}),` without throwing in SSR or non-DOM environments where the global `,c.jsx(n.code,{children:`FileList`}),` constructor is unavailable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The input value of any type to check.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`value is FileList`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Returns `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`value`}),` is a `,c.jsx(n.code,{children:`FileList`}),` instance, otherwise `,c.jsx(n.code,{children:`false`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`value`}),` to `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFileList } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'file'

console.log(isFileList(input.files)) // true
console.log(isFileList([])) // false
console.log(isFileList(null)) // false

if (isFileList(input.files)) {
  console.log(input.files.length)
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};