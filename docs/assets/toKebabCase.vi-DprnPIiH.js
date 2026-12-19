import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toKebabCase - Chuyển đổi chuỗi sang kebab-case`}),`
`,c.jsx(n.h1,{id:`tokebabcase`,children:c.jsx(n.code,{children:`toKebabCase`})}),`
`,c.jsxs(n.p,{children:[`Chuyển định danh ASCII sang `,c.jsx(n.code,{children:`kebab-case`}),`: loại bỏ ký tự ngoài chữ A–Z/a–z, chữ số, dấu gạch ngang, dấu chấm, dấu gạch dưới và khoảng trắng; thay nhóm khoảng trắng, dấu chấm và dấu gạch dưới bằng dấu gạch ngang rồi chuyển chữ thường. Giữ nguyên dấu gạch ngang có sẵn. Trả về `,c.jsx(n.code,{children:`''`}),` với `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` và chuỗi rỗng. Nhóm chữ hoa liền nhau được gộp: `,c.jsx(n.code,{children:`XMLHttpRequest`}),` → `,c.jsx(n.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — Chuỗi gốc cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi định dạng `,c.jsx(n.code,{children:`kebab-case`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};