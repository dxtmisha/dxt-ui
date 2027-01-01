import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderOpenRouter - Factory nhà cung cấp OpenRouter`}),`
`,c.jsx(t.h1,{id:`aiprovideropenrouter`,children:c.jsx(t.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`OpenRouter`}),` thông qua Chat Completions API của `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, khởi tạo `,c.jsx(t.code,{children:`createOpenAI`}),` với `,c.jsx(t.code,{children:`name: 'openrouter'`}),` cùng URL gốc của OpenRouter, cô lập hoàn toàn việc lấy khóa API vào `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` và trả về factory `,c.jsx(t.code,{children:`LanguageModel`}),` thông qua `,c.jsx(t.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` và bản sao `,c.jsx(t.code,{children:`headers`}),` từ `,c.jsx(t.code,{children:`options`}),` thông qua `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Cấu hình `,c.jsx(t.code,{children:`createOpenAI(...)`}),` với `,c.jsx(t.code,{children:`name: 'openrouter'`}),` và mặc định `,c.jsx(t.code,{children:`baseURL`}),` là `,c.jsx(t.code,{children:`'https://openrouter.ai/api/v1'`}),` khi bỏ trống.`]}),`
`,c.jsxs(t.li,{children:[`Khi `,c.jsx(t.code,{children:`options.key`}),` bị bỏ trống, truyền hàm phân giải `,c.jsx(t.code,{children:`apiKey`}),` lười an toàn SSR để đọc và cắt khoảng trắng từ `,c.jsx(t.code,{children:`process.env.OPENROUTER_API_KEY`}),`, ném lỗi rõ ràng nếu thiếu — `,c.jsxs(t.strong,{children:[`không bao giờ tự động quay về `,c.jsx(t.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`(modelId: string) => provider.chat(modelId)`}),` để gửi yêu cầu tới endpoint Chat Completions của OpenRouter.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không thể nạp `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API OpenRouter (mặc định đọc lười từ `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API tương thích OpenRouter tùy chỉnh (mặc định `,c.jsx(t.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh (ví dụ `,c.jsx(t.code,{children:`HTTP-Referer`}),`, `,c.jsx(t.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp OpenRouter đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};