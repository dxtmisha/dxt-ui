import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderGroq - Factory nhà cung cấp Groq`}),`
`,c.jsx(n.h1,{id:`aiprovidergroq`,children:c.jsx(n.code,{children:`aiProviderGroq`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`Groq`}),` thông qua Chat Completions API của `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, khởi tạo `,c.jsx(n.code,{children:`createOpenAI`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(n.code,{children:`toAiProviderSettings`}),` (mặc định `,c.jsx(n.code,{children:`baseURL`}),` là `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` và `,c.jsx(n.code,{children:`name`}),` là `,c.jsx(n.code,{children:`'groq'`}),`), và trả về factory `,c.jsx(n.code,{children:`LanguageModel`}),` ủy quyền cho `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` và `,c.jsx(n.code,{children:`headers`}),` từ `,c.jsx(n.code,{children:`options`}),` thông qua `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Đặt tên nhà cung cấp `,c.jsx(n.code,{children:`name: 'groq'`}),` và mặc định `,c.jsx(n.code,{children:`baseURL`}),` là `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` khi bỏ trống hoặc là chuỗi rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Sử dụng `,c.jsx(n.code,{children:`options.key`}),` khi được cung cấp rõ ràng; nếu bỏ trống sẽ đọc lười và an toàn cho SSR từ `,c.jsx(n.code,{children:`process.env.GROQ_API_KEY`}),` (đã cắt khoảng trắng) và ném lỗi rõ ràng khi thiếu — không bao giờ quay về dùng `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` tạo mô hình thông qua `,c.jsx(n.code,{children:`provider.chat(modelId)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu không thể nạp `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`, ghi nhận lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),` và ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API Groq (nếu bỏ trống sẽ tự động lấy lười từ `,c.jsx(n.code,{children:`GROQ_API_KEY`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tương thích Groq tùy chỉnh (mặc định `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Groq đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderGroq } from '@dxtmisha/ai'

const factory = await aiProviderGroq({
  key: process.env.GROQ_API_KEY
})

const model = factory('llama-3.3-70b-versatile')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};