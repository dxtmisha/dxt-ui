import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/getConfigAi - Lấy cấu hình AI`}),`
`,c.jsx(r.h1,{id:`getconfigai`,children:c.jsx(r.code,{children:`getConfigAi`})}),`
`,c.jsxs(r.blockquote,{children:[`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`API nội bộ.`}),` `,c.jsx(r.code,{children:`getConfigAi`}),` được dùng bên trong `,c.jsx(r.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(r.p,{children:`Hàm trả về cấu hình AI, bao gồm khóa API và mô hình.`}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`[string, string]`}),` — một bộ gồm khóa API và tên mô hình.`]}),`
`,c.jsx(r.h2,{id:`cơ-chế-hoạt-động`,children:`Cơ chế hoạt động`}),`
`,c.jsxs(r.p,{children:[`Hàm truy xuất các giá trị cấu hình từ lớp `,c.jsx(r.code,{children:`PropertiesConfig`}),`, lớp này quản lý các cài đặt cấp dự án.`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:"const [apiKey, model] = getConfigAi()\nconsole.log(`API Key: ${apiKey}, Model: ${model}`)\n"})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};