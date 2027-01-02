import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toKebabCase - Chuyển đổi chuỗi sang kebab-case`}),`
`,c.jsx(t.h1,{id:`tokebabcase`,children:c.jsx(t.code,{children:`toKebabCase`})}),`
`,c.jsxs(t.p,{children:[`Chuyển định danh ASCII sang `,c.jsx(t.code,{children:`kebab-case`}),`: loại bỏ ký tự ngoài chữ A–Z/a–z, chữ số, dấu gạch ngang, dấu chấm, dấu gạch dưới và khoảng trắng; thay nhóm khoảng trắng, dấu chấm và dấu gạch dưới bằng dấu gạch ngang rồi chuyển chữ thường. Giữ nguyên dấu gạch ngang có sẵn. Trả về `,c.jsx(t.code,{children:`''`}),` với `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` và chuỗi rỗng. Nhóm chữ hoa liền nhau được gộp: `,c.jsx(t.code,{children:`XMLHttpRequest`}),` → `,c.jsx(t.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — Chuỗi gốc cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi định dạng `,c.jsx(t.code,{children:`kebab-case`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};