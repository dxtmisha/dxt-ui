import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderZai - Factory nhà cung cấp Z.ai`}),`
`,c.jsx(n.h1,{id:`aiproviderzai`,children:c.jsx(n.code,{children:`aiProviderZai`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`Z.ai (GLM / Zhipu)`}),` thông qua Chat Completions API của `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy, cấu hình `,c.jsx(n.code,{children:`createOpenAI`}),` với `,c.jsx(n.code,{children:`name: 'zai'`}),` và URL gốc của Z.ai, cô lập việc đọc khóa API sang `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` hoặc `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` (không bao giờ rơi về `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`), đồng thời trả về factory `,c.jsx(n.code,{children:`LanguageModel`}),` định tuyến qua `,c.jsx(n.code,{children:`.chat(modelId)`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` và `,c.jsx(n.code,{children:`headers`}),` từ `,c.jsx(n.code,{children:`options`}),` thông qua `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi tạo `,c.jsx(n.code,{children:`createOpenAI(...)`}),` với `,c.jsx(n.code,{children:`name: 'zai'`}),` và mặc định `,c.jsx(n.code,{children:`baseURL`}),` là `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Sử dụng `,c.jsx(n.code,{children:`options.key`}),` khi được truyền vào; nếu bỏ trống sẽ dùng hàm giải quyết lười an toàn với SSR để đọc và cắt khoảng trắng `,c.jsx(n.code,{children:`process.env.ZAI_API_KEY`}),` (dự phòng sang `,c.jsx(n.code,{children:`process.env.ZHIPU_API_KEY`}),`), ném lỗi rõ ràng khi thiếu khóa và ngăn hoàn toàn việc dùng nhầm `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` chuyển tiếp mọi `,c.jsx(n.code,{children:`modelId`}),` tới `,c.jsx(n.code,{children:`provider.chat(modelId)`}),` (Chat Completions API).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API Z.ai (mặc định dùng `,c.jsx(n.code,{children:`ZAI_API_KEY`}),`, sau đó `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` khi bỏ trống; ném lỗi nếu không có biến nào được thiết lập).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tương thích OpenAI của Z.ai / Zhipu tùy chỉnh (mặc định `,c.jsx(n.code,{children:`'https://api.z.ai/api/paas/v4'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Z.ai đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderZai } from '@dxtmisha/ai'

// Truyền khóa tường minh với URL gốc Z.ai mặc định
const factory = await aiProviderZai({
  key: process.env.ZAI_API_KEY
})

const mainModel = factory('glm-4.5')
const airModel = factory('glm-4.5-air')

// Hoặc tự động đọc ZAI_API_KEY / ZHIPU_API_KEY từ biến môi trường
const envFactory = await aiProviderZai({
  baseURL: 'https://open.bigmodel.cn/api/paas/v4'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};