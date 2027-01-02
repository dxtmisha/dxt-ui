import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderQwen - Factory nhà cung cấp Qwen`}),`
`,c.jsx(t.h1,{id:`aiproviderqwen`,children:c.jsx(t.code,{children:`aiProviderQwen`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`Qwen (Alibaba Cloud DashScope)`}),` thông qua Chat Completions API của `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, cấu hình `,c.jsx(t.code,{children:`createOpenAI`}),` với `,c.jsx(t.code,{children:`name: 'qwen'`}),` và URL gốc API tương thích OpenAI của DashScope, cô lập việc đọc khóa API sang `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` (không bao giờ rơi về `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`), đồng thời trả về factory `,c.jsx(t.code,{children:`LanguageModel`}),` định tuyến qua `,c.jsx(t.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` và `,c.jsx(t.code,{children:`headers`}),` từ `,c.jsx(t.code,{children:`options`}),` thông qua `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi tạo `,c.jsx(t.code,{children:`createOpenAI(...)`}),` với `,c.jsx(t.code,{children:`name: 'qwen'`}),` và mặc định `,c.jsx(t.code,{children:`baseURL`}),` là `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Sử dụng `,c.jsx(t.code,{children:`options.key`}),` khi được truyền vào; nếu bỏ trống sẽ dùng hàm giải quyết lười an toàn với SSR để đọc và cắt khoảng trắng `,c.jsx(t.code,{children:`process.env.DASHSCOPE_API_KEY`}),` (dự phòng bằng `,c.jsx(t.code,{children:`process.env.QWEN_API_KEY`}),`), ném lỗi rõ ràng khi thiếu khóa và ngăn hoàn toàn việc dùng nhầm `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` chuyển tiếp mọi `,c.jsx(t.code,{children:`modelId`}),` tới `,c.jsx(t.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`,c.jsxs(t.li,{children:[`Nếu không thể nạp `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API Qwen (DashScope) (mặc định dùng `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),`, sau đó `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` khi bỏ trống; ném lỗi nếu không có khóa nào được thiết lập).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API tương thích DashScope/Qwen tùy chỉnh (mặc định `,c.jsx(t.code,{children:`'https://dashscope-intl.aliyuncs.com/compatible-mode/v1'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Qwen đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderQwen } from '@dxtmisha/ai'

// Truyền khóa tường minh với URL gốc DashScope quốc tế mặc định
const factory = await aiProviderQwen({
  key: process.env.DASHSCOPE_API_KEY
})

const plusModel = factory('qwen-plus')
const maxModel = factory('qwen-max')

// Hoặc tự động đọc DASHSCOPE_API_KEY / QWEN_API_KEY từ biến môi trường
const envFactory = await aiProviderQwen()

// Ghi đè bằng endpoint DashScope cho Trung Quốc đại lục
const cnFactory = await aiProviderQwen({
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};