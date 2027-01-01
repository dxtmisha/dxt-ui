import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiZAiLite - Lớp Z.ai (Zhipu AI) Rút gọn`}),`
`,c.jsx(n.h1,{id:`lớp-aizailite`,children:`Lớp AiZAiLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiZAiLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiZAiLite`}),` là một triển khai gọn nhẹ của `,c.jsx(n.code,{children:`AiOpenAiLite`}),` được định cấu hình riêng cho Zhipu AI (Z.ai). Nó ghi đè phương thức khởi tạo client để điều hướng tất cả các yêu cầu dịch vụ đến endpoint tương thích với OpenAI của Z.ai.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng Tương thích OpenAI`}),` — kế thừa tất cả các khả năng của `,c.jsx(n.code,{children:`AiOpenAiLite`}),` bao gồm tạo văn bản, bộ đệm lời nhắc và cấu trúc đa phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Endpoint Chuyên dụng`}),` — tự động định cấu hình client OpenAI với URL cơ sở của Z.ai (`,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AiZAiLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API key cho dịch vụ Z.ai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Định danh mô hình ban đầu (ví dụ: 'glm-4').`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(n.p,{children:[`Lớp này ghi đè hook khởi tạo của `,c.jsx(n.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Khởi tạo client `,c.jsx(n.code,{children:`OpenAI`}),` với URL cơ sở của Z.ai và key được cung cấp.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};