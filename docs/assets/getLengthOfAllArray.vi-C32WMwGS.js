import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getLengthOfAllArray - Độ dài của tất cả phần tử trong mảng`}),`
`,c.jsx(n.h1,{id:`getlengthofallarray`,children:c.jsx(n.code,{children:`getLengthOfAllArray`})}),`
`,c.jsxs(n.p,{children:[`Tạo và trả về một mảng mới bao gồm độ dài (thuộc tính `,c.jsx(n.code,{children:`.length`}),`) của tất cả các phần tử trong mảng hoặc đối tượng chuỗi được cung cấp.`]}),`
`,c.jsx(n.p,{children:`Độ dài được tính theo đơn vị mã UTF-16 của JavaScript, không phải số grapheme. Tập hợp nullish trả về mảng rỗng; phần tử nullish có độ dài 0.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectOrArray<string | null | undefined> | null`}),` — Mảng hoặc đối tượng chuỗi đầu vào.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number[]`}),` — Một mảng các số, trong đó mỗi số tương ứng với độ dài của chuỗi trong tập hợp nguồn (hoặc `,c.jsx(n.code,{children:`0`}),` nếu phần tử không xác định hoặc rỗng).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getLengthOfAllArray } from '@dxtmisha/functional-basic'

const data = ['đỏ', 'xanh dương', 'xanh lá']
const lengths = getLengthOfAllArray(data)

console.log(lengths) // [2, 10, 7]
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};