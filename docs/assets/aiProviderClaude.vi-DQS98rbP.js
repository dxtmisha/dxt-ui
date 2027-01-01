import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderClaude - Factory nhà cung cấp Anthropic Claude`}),`
`,c.jsx(t.h1,{id:`aiproviderclaude`,children:c.jsx(t.code,{children:`aiProviderClaude`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`Anthropic (Claude)`}),` thông qua `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),`. Tự động nạp động `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` tại thời điểm chạy và khởi tạo `,c.jsx(t.code,{children:`createAnthropic`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(t.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trích xuất `,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),` và `,c.jsx(t.code,{children:`headers`}),` từ `,c.jsx(t.code,{children:`options`}),` thông qua `,c.jsx(t.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khởi tạo và trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` do `,c.jsx(t.code,{children:`createAnthropic(...)`}),` tạo ra.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không thể nạp `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),`, ghi nhận lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API Anthropic (mặc định dùng `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API Anthropic tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Anthropic đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderClaude } from '@dxtmisha/ai'

const factory = await aiProviderClaude({
  key: process.env.ANTHROPIC_API_KEY,
  headers: { 'anthropic-beta': 'prompt-caching-2024-07-31' }
})

const model = factory('claude-sonnet-4-5')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};