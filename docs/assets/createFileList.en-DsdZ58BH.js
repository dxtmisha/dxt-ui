import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/createFileList - Creating a FileList object`}),`
`,c.jsx(n.h1,{id:`createfilelist`,children:c.jsx(n.code,{children:`createFileList`})}),`
`,c.jsxs(n.p,{children:[`Creates a browser `,c.jsx(n.code,{children:`FileList`}),` object from a single `,c.jsx(n.code,{children:`File`}),`, an array of `,c.jsx(n.code,{children:`File`}),` instances, or an existing `,c.jsx(n.code,{children:`FileList`}),` using `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & API guards`}),`: Returns `,c.jsx(n.code,{children:`undefined`}),` outside a DOM runtime, when `,c.jsx(n.code,{children:`value`}),` is `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, or when `,c.jsx(n.code,{children:`File`}),` / `,c.jsx(n.code,{children:`DataTransfer`}),` is unavailable.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Existing `,c.jsx(n.code,{children:`FileList`})]}),`: Returns the passed `,c.jsx(n.code,{children:`FileList`}),` as is when `,c.jsx(n.code,{children:`multiple`}),` is `,c.jsx(n.code,{children:`true`}),` or `,c.jsx(n.code,{children:`value.length <= 1`}),`. When `,c.jsx(n.code,{children:`multiple`}),` is `,c.jsx(n.code,{children:`false`}),` and `,c.jsx(n.code,{children:`value.length > 1`}),`, constructs a new single-file `,c.jsx(n.code,{children:`FileList`}),` containing only the first file via `,c.jsx(n.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`File`}),` and `,c.jsx(n.code,{children:`readonly File[]`})]}),`: Filters valid `,c.jsx(n.code,{children:`File`}),` instances, limits the list to the first item when `,c.jsx(n.code,{children:`multiple`}),` is `,c.jsx(n.code,{children:`false`}),`, adds the files to a `,c.jsx(n.code,{children:`DataTransfer`}),` instance, and returns `,c.jsx(n.code,{children:`dataTransfer.files`}),`. Returns `,c.jsx(n.code,{children:`undefined`}),` if no valid `,c.jsx(n.code,{children:`File`}),` objects remain.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Input file, array of files, or existing `,c.jsx(n.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Whether multiple files are allowed (defaults to `,c.jsx(n.code,{children:`true`}),`). When `,c.jsx(n.code,{children:`false`}),`, keeps only the first file.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`FileList | undefined`}),` — Created or passed-through `,c.jsx(n.code,{children:`FileList`}),`, or `,c.jsx(n.code,{children:`undefined`}),` when unavailable or empty.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

const fileA = new File(['hello'], 'a.txt', { type: 'text/plain' })
const fileB = new File(['world'], 'b.txt', { type: 'text/plain' })

// Create a FileList from a single File
const singleList = createFileList(fileA)

// Create a FileList from multiple files
const multiList = createFileList([fileA, fileB])

// Restrict to the first file (e.g. for non-multiple <input type="file">)
const limitedList = createFileList([fileA, fileB], false)

if (limitedList) {
  fileInput.files = limitedList
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};