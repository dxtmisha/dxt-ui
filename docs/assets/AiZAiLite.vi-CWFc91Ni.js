import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiZAiLite - Lớp Z.ai (Zhipu AI) Rút gọn`}),`
`,c.jsx(t.h1,{id:`lớp-aizailite`,children:`Lớp AiZAiLite`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiZAiLite`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiZAiLite`}),` là một triển khai gọn nhẹ của `,c.jsx(t.code,{children:`AiOpenAiLite`}),` được định cấu hình riêng cho Zhipu AI (Z.ai). Nó ghi đè phương thức khởi tạo client để điều hướng tất cả các yêu cầu dịch vụ đến endpoint tương thích với OpenAI của Z.ai.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khả năng Tương thích OpenAI`}),` — kế thừa tất cả các khả năng của `,c.jsx(t.code,{children:`AiOpenAiLite`}),` bao gồm tạo văn bản, bộ đệm lời nhắc và cấu trúc đa phương thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Endpoint Chuyên dụng`}),` — tự động định cấu hình client OpenAI với URL cơ sở của Z.ai (`,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AiZAiLite`}),` yêu cầu truyền thông tin xác thực thủ công thông qua constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API key cho dịch vụ Z.ai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Định danh mô hình ban đầu (ví dụ: 'glm-4').`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiZAiLite(process.env.ZAI_API_KEY, 'glm-4')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`các-hook-triển-khai-nội-bộ`,children:`Các Hook Triển khai Nội bộ`}),`
`,c.jsxs(t.p,{children:[`Lớp này ghi đè hook khởi tạo của `,c.jsx(t.code,{children:`AiOpenAiLite`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Khởi tạo client `,c.jsx(t.code,{children:`OpenAI`}),` với URL cơ sở của Z.ai và key được cung cấp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};