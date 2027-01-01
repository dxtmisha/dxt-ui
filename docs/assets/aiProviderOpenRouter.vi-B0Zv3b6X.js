import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderOpenRouter - Factory nhà cung cấp OpenRouter`}),`
`,c.jsx(n.h1,{id:`aiprovideropenrouter`,children:c.jsx(n.code,{children:`aiProviderOpenRouter`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`OpenRouter`}),` thông qua Chat Completions API của `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, khởi tạo `,c.jsx(n.code,{children:`createOpenAI`}),` với `,c.jsx(n.code,{children:`name: 'openrouter'`}),` cùng URL gốc của OpenRouter, cô lập hoàn toàn việc lấy khóa API vào `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` và trả về factory `,c.jsx(n.code,{children:`LanguageModel`}),` thông qua `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` và bản sao `,c.jsx(n.code,{children:`headers`}),` từ `,c.jsx(n.code,{children:`options`}),` thông qua `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Cấu hình `,c.jsx(n.code,{children:`createOpenAI(...)`}),` với `,c.jsx(n.code,{children:`name: 'openrouter'`}),` và mặc định `,c.jsx(n.code,{children:`baseURL`}),` là `,c.jsx(n.code,{children:`'https://openrouter.ai/api/v1'`}),` khi bỏ trống.`]}),`
`,c.jsxs(n.li,{children:[`Khi `,c.jsx(n.code,{children:`options.key`}),` bị bỏ trống, truyền hàm phân giải `,c.jsx(n.code,{children:`apiKey`}),` lười an toàn SSR để đọc và cắt khoảng trắng từ `,c.jsx(n.code,{children:`process.env.OPENROUTER_API_KEY`}),`, ném lỗi rõ ràng nếu thiếu — `,c.jsxs(n.strong,{children:[`không bao giờ tự động quay về `,c.jsx(n.code,{children:`OPENAI_API_KEY`})]}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`(modelId: string) => provider.chat(modelId)`}),` để gửi yêu cầu tới endpoint Chat Completions của OpenRouter.`]}),`
`,c.jsxs(n.li,{children:[`Nếu không thể nạp `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`, ghi nhận lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),` và ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API OpenRouter (mặc định đọc lười từ `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tương thích OpenRouter tùy chỉnh (mặc định `,c.jsx(n.code,{children:`'https://openrouter.ai/api/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh (ví dụ `,c.jsx(n.code,{children:`HTTP-Referer`}),`, `,c.jsx(n.code,{children:`X-Title`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp OpenRouter đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderOpenRouter } from '@dxtmisha/ai'

const factory = await aiProviderOpenRouter({
  key: process.env.OPENROUTER_API_KEY,
  headers: {
    'HTTP-Referer': 'https://example.com',
    'X-Title': 'My App'
  }
})

const model = factory('anthropic/claude-sonnet-4')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};