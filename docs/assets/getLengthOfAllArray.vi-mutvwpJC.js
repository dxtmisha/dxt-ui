import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLengthOfAllArray - Độ dài của tất cả phần tử trong mảng`}),`
`,c.jsx(r.h1,{id:`getlengthofallarray`,children:c.jsx(r.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(r.p,{children:[`Tạo và trả về một mảng mới bao gồm độ dài (thuộc tính `,c.jsx(r.code,{children:`.length`}),`) của tất cả các phần tử trong mảng hoặc đối tượng chuỗi được cung cấp.`]}),`
`,c.jsx(r.p,{children:`Độ dài được tính theo đơn vị mã UTF-16 của JavaScript, không phải số grapheme. Tập hợp nullish trả về mảng rỗng; phần tử nullish có độ dài 0.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Mảng hoặc đối tượng chuỗi đầu vào.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`number[]`}),` — Một mảng các số, trong đó mỗi số tương ứng với độ dài của chuỗi trong tập hợp nguồn (hoặc `,c.jsx(r.code,{children:`0`}),` nếu phần tử không xác định hoặc rỗng).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['đỏ', 'xanh dương', 'xanh lá']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [2, 10, 7]
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};