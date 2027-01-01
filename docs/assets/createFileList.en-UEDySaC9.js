import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/createFileList - Creating a FileList object`}),`
`,c.jsx(t.h1,{id:`createfilelist`,children:c.jsx(t.code,{children:`createFileList`})}),`
`,c.jsxs(t.p,{children:[`Creates a browser `,c.jsx(t.code,{children:`FileList`}),` object from a single `,c.jsx(t.code,{children:`File`}),`, an array of `,c.jsx(t.code,{children:`File`}),` instances, or an existing `,c.jsx(t.code,{children:`FileList`}),` using `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & API guards`}),`: Returns `,c.jsx(t.code,{children:`undefined`}),` outside a DOM runtime, when `,c.jsx(t.code,{children:`value`}),` is `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, or when `,c.jsx(t.code,{children:`File`}),` / `,c.jsx(t.code,{children:`DataTransfer`}),` is unavailable.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Existing `,c.jsx(t.code,{children:`FileList`})]}),`: Returns the passed `,c.jsx(t.code,{children:`FileList`}),` as is when `,c.jsx(t.code,{children:`multiple`}),` is `,c.jsx(t.code,{children:`true`}),` or `,c.jsx(t.code,{children:`value.length <= 1`}),`. When `,c.jsx(t.code,{children:`multiple`}),` is `,c.jsx(t.code,{children:`false`}),` and `,c.jsx(t.code,{children:`value.length > 1`}),`, constructs a new single-file `,c.jsx(t.code,{children:`FileList`}),` containing only the first file via `,c.jsx(t.code,{children:`DataTransfer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`File`}),` and `,c.jsx(t.code,{children:`readonly File[]`})]}),`: Filters valid `,c.jsx(t.code,{children:`File`}),` instances, limits the list to the first item when `,c.jsx(t.code,{children:`multiple`}),` is `,c.jsx(t.code,{children:`false`}),`, adds the files to a `,c.jsx(t.code,{children:`DataTransfer`}),` instance, and returns `,c.jsx(t.code,{children:`dataTransfer.files`}),`. Returns `,c.jsx(t.code,{children:`undefined`}),` if no valid `,c.jsx(t.code,{children:`File`}),` objects remain.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: File | readonly File[] | FileList | null`}),` — Input file, array of files, or existing `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Whether multiple files are allowed (defaults to `,c.jsx(t.code,{children:`true`}),`). When `,c.jsx(t.code,{children:`false`}),`, keeps only the first file.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`FileList | undefined`}),` — Created or passed-through `,c.jsx(t.code,{children:`FileList`}),`, or `,c.jsx(t.code,{children:`undefined`}),` when unavailable or empty.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createFileList } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};