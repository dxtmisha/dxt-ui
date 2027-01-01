import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toOptionalText - Chuyển đổi văn bản tùy chọn`}),`
`,c.jsx(t.h1,{id:`tooptionaltext`,children:c.jsx(t.code,{children:`toOptionalText`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi giá trị tùy chọn thành chuỗi đã cắt bỏ khoảng trắng ở hai đầu. Chuỗi rỗng, chỉ chứa khoảng trắng, `,c.jsx(t.code,{children:`null`}),` và các giá trị không phải chuỗi được chuyển thành `,c.jsx(t.code,{children:`null`}),`, đồng thời giữ nguyên `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Giá trị thô tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string | null | undefined`}),` — Chuỗi đã cắt khoảng trắng, `,c.jsx(t.code,{children:`null`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toOptionalText } from '@dxtmisha/functional-basic'

console.log(toOptionalText()) // undefined
console.log(toOptionalText(null)) // null
console.log(toOptionalText('   ')) // null
console.log(toOptionalText(123)) // null
console.log(toOptionalText('  hello world  ')) // 'hello world'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};