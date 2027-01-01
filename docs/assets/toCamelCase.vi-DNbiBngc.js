import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/toCamelCase - Chuyển đổi chuỗi thành camelCase`}),`
`,c.jsx(t.h1,{id:`tocamelcase`,children:c.jsx(t.code,{children:`toCamelCase`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi một chuỗi văn bản thành định dạng `,c.jsx(t.code,{children:`camelCase`}),`. Hàm loại bỏ các ký tự đặc biệt, thay thế khoảng trắng, dấu chấm và dấu gạch dưới bằng dấu gạch nối, viết hoa các chữ cái sau dấu gạch nối và đảm bảo chữ cái đầu tiên của chuỗi là chữ thường.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — Chuỗi đầu vào cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi ở định dạng `,c.jsx(t.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCamelCase } from '@dxtmisha/functional-basic'

console.log(toCamelCase('Hello World')) // 'helloWorld'
console.log(toCamelCase('user-profile-data')) // 'userProfileData'
console.log(toCamelCase('user_profile_data')) // 'userProfileData'
console.log(toCamelCase('Some_Special@String')) // 'someSpecialString'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};