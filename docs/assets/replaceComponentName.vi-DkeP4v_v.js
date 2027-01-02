import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Chuỗi & Định dạng/replaceComponentName - Thay thế tên thành phần trong văn bản`}),`
`,c.jsx(t.h1,{id:`replacecomponentname`,children:c.jsx(t.code,{children:`replaceComponentName`})}),`
`,c.jsxs(t.p,{children:[`Thay thế các thẻ HTML của một thành phần (component) cụ thể trong chuỗi văn bản bằng các thẻ mới. Hàm tìm kiếm các thẻ mở (`,c.jsx(t.code,{children:`<name`}),`) và thẻ đóng (`,c.jsx(t.code,{children:`</name`}),`) không phân biệt chữ hoa chữ thường và thay thế chúng bằng `,c.jsx(t.code,{children:`componentName`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string | null`}),` — Văn bản gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | null`}),` — Tên thành phần cần thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentName?: string | null`}),` — Tên thành phần mới.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Văn bản đã thay đổi với các thẻ mới hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có văn bản gốc được cung cấp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { replaceComponentName } from '@dxtmisha/functional-basic'

const template = '<Button>Nhấp vào tôi</Button>'
console.log(replaceComponentName(template, 'Button', 'AppButton')) 
// '<AppButton>Nhấp vào tôi</AppButton>'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};