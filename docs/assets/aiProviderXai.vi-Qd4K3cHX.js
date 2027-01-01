import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderXai - Factory nhà cung cấp xAI (Grok)`}),`
`,c.jsx(n.h1,{id:`aiproviderxai`,children:c.jsx(n.code,{children:`aiProviderXai`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`xAI (Grok)`}),` thông qua `,c.jsx(n.code,{children:`@ai-sdk/xai`}),`. Tự động nạp động `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` tại thời điểm chạy và khởi tạo `,c.jsx(n.code,{children:`createXai`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(n.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` và bản sao nông của `,c.jsx(n.code,{children:`headers`}),` từ `,c.jsx(n.code,{children:`options`}),` thông qua `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi tạo và trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` do `,c.jsx(n.code,{children:`createXai(...)`}),` tạo ra.`]}),`
`,c.jsxs(n.li,{children:[`Nếu không thể nạp `,c.jsx(n.code,{children:`@ai-sdk/xai`}),`, ghi nhận lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),` và ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),`) kèm hướng dẫn cài đặt, giữ lỗi gốc trong `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API xAI (mặc định dùng `,c.jsx(n.code,{children:`XAI_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API xAI tùy chỉnh (mặc định `,c.jsx(n.code,{children:`'https://api.x.ai/v1'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp xAI đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderXai } from '@dxtmisha/ai'

const factory = await aiProviderXai({
  key: process.env.XAI_API_KEY,
  baseURL: 'https://api.x.ai/v1'
})

const model = factory('grok-3')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};