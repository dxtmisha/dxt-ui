import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLengthOfAllArray - Độ dài của tất cả phần tử trong mảng`}),`
`,c.jsx(t.h1,{id:`getlengthofallarray`,children:c.jsx(t.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(t.p,{children:[`Tạo và trả về một mảng mới bao gồm độ dài (thuộc tính `,c.jsx(t.code,{children:`.length`}),`) của tất cả các phần tử trong mảng hoặc đối tượng chuỗi được cung cấp.`]}),`
`,c.jsx(t.p,{children:`Độ dài được tính theo đơn vị mã UTF-16 của JavaScript, không phải số grapheme. Tập hợp nullish trả về mảng rỗng; phần tử nullish có độ dài 0.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Mảng hoặc đối tượng chuỗi đầu vào.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number[]`}),` — Một mảng các số, trong đó mỗi số tương ứng với độ dài của chuỗi trong tập hợp nguồn (hoặc `,c.jsx(t.code,{children:`0`}),` nếu phần tử không xác định hoặc rỗng).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['đỏ', 'xanh dương', 'xanh lá']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [2, 10, 7]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};