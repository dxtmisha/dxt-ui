import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Functions/setFormRecordValue - Lưu trường form an toàn`}),`
`,c.jsx(t.h1,{id:`setformrecordvalue`,children:c.jsx(t.code,{children:`setFormRecordValue`})}),`
`,c.jsxs(t.p,{children:[`Lưu trường form thành `,c.jsx(t.strong,{children:`thuộc tính riêng`}),` của đối tượng mà không đổi prototype, nên các tên như `,c.jsx(t.code,{children:`__proto__`}),` vẫn là trường bình thường.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`record: Record<string, T>`}),` — đối tượng đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — giá trị trường.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setFormRecordValue } from '@dxtmisha/constructor'

const record: Record<string, string> = {}

setFormRecordValue(record, '__proto__', 'text')
Object.keys(record) // ['__proto__']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};