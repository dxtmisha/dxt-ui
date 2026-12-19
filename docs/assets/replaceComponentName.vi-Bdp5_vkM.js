import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/replaceComponentName - Thay thế tên thành phần trong văn bản`}),`
`,c.jsx(n.h1,{id:`replacecomponentname`,children:c.jsx(n.code,{children:`replaceComponentName`})}),`
`,c.jsxs(n.p,{children:[`Thay thế các thẻ HTML của một thành phần (component) cụ thể trong chuỗi văn bản bằng các thẻ mới. Hàm tìm kiếm các thẻ mở (`,c.jsx(n.code,{children:`<name`}),`) và thẻ đóng (`,c.jsx(n.code,{children:`</name`}),`) không phân biệt chữ hoa chữ thường và thay thế chúng bằng `,c.jsx(n.code,{children:`componentName`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string | null`}),` — Văn bản gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | null`}),` — Tên thành phần cần thay thế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentName?: string | null`}),` — Tên thành phần mới.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Văn bản đã thay đổi với các thẻ mới hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có văn bản gốc được cung cấp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Nhấp vào tôi</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Nhấp vào tôi</AppButton>'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};