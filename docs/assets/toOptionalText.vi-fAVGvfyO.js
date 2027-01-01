import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toOptionalText - Chuyển đổi văn bản tùy chọn`}),`
`,c.jsx(r.h1,{id:`tooptionaltext`,children:c.jsx(r.code,{children:`toOptionalText`})}),`
`,c.jsxs(r.p,{children:[`Chuyển đổi giá trị tùy chọn thành chuỗi đã cắt bỏ khoảng trắng ở hai đầu. Chuỗi rỗng, chỉ chứa khoảng trắng, `,c.jsx(r.code,{children:`null`}),` và các giá trị không phải chuỗi được chuyển thành `,c.jsx(r.code,{children:`null`}),`, đồng thời giữ nguyên `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: unknown`}),` — Giá trị thô tùy chọn.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`string | null | undefined`}),` — Chuỗi đã cắt khoảng trắng, `,c.jsx(r.code,{children:`null`}),`, hoặc `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toOptionalText } from '@dxtmisha/functional-basic'

console.log(toOptionalText()) // undefined
console.log(toOptionalText(null)) // null
console.log(toOptionalText('   ')) // null
console.log(toOptionalText(123)) // null
console.log(toOptionalText('  hello world  ')) // 'hello world'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};