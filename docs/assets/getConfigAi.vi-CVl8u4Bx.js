import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/getConfigAi - Lấy cấu hình AI`}),`
`,c.jsx(n.h1,{id:`getconfigai`,children:c.jsx(n.code,{children:`getConfigAi`})}),`
`,c.jsx(n.p,{children:`Hàm trả về cấu hình AI, bao gồm khóa API và mô hình.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`[string, string]`}),` — một bộ gồm khóa API và tên mô hình.`]}),`
`,c.jsx(n.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm truy xuất các giá trị cấu hình từ lớp `,c.jsx(n.code,{children:`PropertiesConfig`}),`, lớp này quản lý các cài đặt cấp dự án.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getConfigAi } from '@dxtmisha/scripts'

const [apiKey, model] = getConfigAi()
console.log(\`API Key: \${apiKey}, Model: \${model}\`)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};