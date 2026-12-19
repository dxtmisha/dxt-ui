import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toOptionalText - Chuyển đổi văn bản tùy chọn`}),`
`,c.jsx(n.h1,{id:`tooptionaltext`,children:c.jsx(n.code,{children:`toOptionalText`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi giá trị tùy chọn thành chuỗi đã cắt bỏ khoảng trắng ở hai đầu. Chuỗi rỗng, chỉ chứa khoảng trắng, `,c.jsx(n.code,{children:`null`}),` và các giá trị không phải chuỗi được chuyển thành `,c.jsx(n.code,{children:`null`}),`, đồng thời giữ nguyên `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Giá trị thô tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | null | undefined`}),` — Chuỗi đã cắt khoảng trắng, `,c.jsx(n.code,{children:`null`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toOptionalText } from '@dxtmisha/functional-basic'

console.log(toOptionalText()) // undefined
console.log(toOptionalText(null)) // null
console.log(toOptionalText('   ')) // null
console.log(toOptionalText(123)) // null
console.log(toOptionalText('  hello world  ')) // 'hello world'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};