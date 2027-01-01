import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Functions/setFormRecordValue - Lưu trường form an toàn`}),`
`,c.jsx(r.h1,{id:`setformrecordvalue`,children:c.jsx(r.code,{children:`setFormRecordValue`})}),`
`,c.jsxs(r.p,{children:[`Lưu trường form thành `,c.jsx(r.strong,{children:`thuộc tính riêng`}),` của đối tượng mà không đổi prototype, nên các tên như `,c.jsx(r.code,{children:`__proto__`}),` vẫn là trường bình thường.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`record: Record<string, T>`}),` — đối tượng đích.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`name: string`}),` — tên trường.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: T`}),` — giá trị trường.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setFormRecordValue } from '@dxtmisha/constructor'

const record: Record<string, string> = {}

setFormRecordValue(record, '__proto__', 'text')
Object.keys(record) // ['__proto__']
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};