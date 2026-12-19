import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getMaxLengthAllArray - Chiều dài lớn nhất trong mảng`}),`
`,c.jsx(n.h1,{id:`getmaxlengthallarray`,children:c.jsx(n.code,{children:`getMaxLengthAllArray`})}),`
`,c.jsxs(n.p,{children:[`Một tiện ích tìm chuỗi dài nhất trong mảng hoặc đối tượng đã cung cấp và trả về độ dài của nó (dưới dạng một số). Hàm sử dụng `,c.jsx(n.code,{children:`Math.max`}),` kết hợp với `,c.jsx(n.code,{children:`getLengthOfAllArray`}),` (tự động chuyển sang `,c.jsx(n.code,{children:`.reduce()`}),` đối với tập hợp lớn hơn 10.000 phần tử để tránh tràn ngăn xếp lệnh gọi).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — Mảng hoặc đối tượng chuỗi đầu vào; tập hợp nullish trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Độ dài của chuỗi dài nhất trong tập hợp. Nếu truyền vào mảng hoặc đối tượng rỗng, hàm sẽ trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMaxLengthAllArray } from '@dxtmisha/functional-basic'

const phrases = ['Xin chào', 'Chào buổi sáng', 'Chào']
const maxLength = getMaxLengthAllArray(phrases)

console.log(maxLength) // 14 ("Chào buổi sáng")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};