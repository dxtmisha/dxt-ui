import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Mảng & Tập hợp/getMaxLengthAllArray - Chiều dài lớn nhất trong mảng`}),`
`,c.jsx(r.h1,{id:`getmaxlengthallarray`,children:c.jsx(r.code,{children:`getMaxLengthAllArray`})}),`
`,c.jsxs(r.p,{children:[`Một tiện ích tìm chuỗi dài nhất trong mảng hoặc đối tượng đã cung cấp và trả về độ dài của nó (dưới dạng một số). Hàm sử dụng `,c.jsx(r.code,{children:`Math.max`}),` kết hợp với `,c.jsx(r.code,{children:`getLengthOfAllArray`}),` (tự động chuyển sang `,c.jsx(r.code,{children:`.reduce()`}),` đối với tập hợp lớn hơn 10.000 phần tử để tránh tràn ngăn xếp lệnh gọi).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — Mảng hoặc đối tượng chuỗi đầu vào; tập hợp nullish trả về `,c.jsx(r.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`number`}),` — Độ dài của chuỗi dài nhất trong tập hợp. Nếu truyền vào mảng hoặc đối tượng rỗng, hàm sẽ trả về `,c.jsx(r.code,{children:`0`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getMaxLengthAllArray } from '@dxtmisha/functional-basic'

const phrases = ['Xin chào', 'Chào buổi sáng', 'Chào']
const maxLength = getMaxLengthAllArray(phrases)

console.log(maxLength) // 14 ("Chào buổi sáng")
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};