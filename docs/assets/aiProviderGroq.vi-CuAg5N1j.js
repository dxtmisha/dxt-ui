import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderGroq - Factory nhà cung cấp Groq`}),`
`,c.jsx(t.h1,{id:`aiprovidergroq`,children:c.jsx(t.code,{children:`aiProviderGroq`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`Groq`}),` thông qua Chat Completions API của `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, khởi tạo `,c.jsx(t.code,{children:`createOpenAI`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(t.code,{children:`toAiProviderSettings`}),` (mặc định `,c.jsx(t.code,{children:`baseURL`}),` là `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` và `,c.jsx(t.code,{children:`name`}),` là `,c.jsx(t.code,{children:`'groq'`}),`), và trả về factory `,c.jsx(t.code,{children:`LanguageModel`}),` ủy quyền cho `,c.jsx(t.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` và `,c.jsx(t.code,{children:`headers`}),` từ `,c.jsx(t.code,{children:`options`}),` thông qua `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Đặt tên nhà cung cấp `,c.jsx(t.code,{children:`name: 'groq'`}),` và mặc định `,c.jsx(t.code,{children:`baseURL`}),` là `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` khi bỏ trống hoặc là chuỗi rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Sử dụng `,c.jsx(t.code,{children:`options.key`}),` khi được cung cấp rõ ràng; nếu bỏ trống sẽ đọc lười và an toàn cho SSR từ `,c.jsx(t.code,{children:`process.env.GROQ_API_KEY`}),` (đã cắt khoảng trắng) và ném lỗi rõ ràng khi thiếu — không bao giờ quay về dùng `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` tạo mô hình thông qua `,c.jsx(t.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không thể nạp `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API Groq (nếu bỏ trống sẽ tự động lấy lười từ `,c.jsx(t.code,{children:`GROQ_API_KEY`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API tương thích Groq tùy chỉnh (mặc định `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Groq đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderGroq } from '@dxtmisha/ai'

const factory = await aiProviderGroq({
  key: process.env.GROQ_API_KEY
})

const model = factory('llama-3.3-70b-versatile')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};