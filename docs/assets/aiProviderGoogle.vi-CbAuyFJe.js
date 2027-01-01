import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderGoogle - Factory nhà cung cấp Google AI Gemini`}),`
`,c.jsx(t.h1,{id:`aiprovidergoogle`,children:c.jsx(t.code,{children:`aiProviderGoogle`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`Google AI (Gemini)`}),` thông qua `,c.jsx(t.code,{children:`@ai-sdk/google`}),`. Tự động nạp động `,c.jsx(t.code,{children:`@ai-sdk/google`}),` tại thời điểm chạy và khởi tạo `,c.jsx(t.code,{children:`createGoogleGenerativeAI`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@ai-sdk/google`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` và `,c.jsx(t.code,{children:`headers`}),` từ `,c.jsx(t.code,{children:`options`}),` thông qua `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi tạo và trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` do `,c.jsx(t.code,{children:`createGoogleGenerativeAI(...)`}),` tạo ra.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không thể nạp `,c.jsx(t.code,{children:`@ai-sdk/google`}),`, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API Google Generative AI (mặc định dùng `,c.jsx(t.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API Google AI tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Google AI đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderGoogle } from '@dxtmisha/ai'

const factory = await aiProviderGoogle({
  key: process.env.GOOGLE_GENERATIVE_AI_API_KEY
})

const model = factory('gemini-2.5-pro')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};