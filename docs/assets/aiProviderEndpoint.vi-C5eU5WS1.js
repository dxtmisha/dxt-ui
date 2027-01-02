import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderEndpoint - Factory nhà cung cấp Endpoint HTTP & SSE`}),`
`,c.jsx(t.h1,{id:`aiproviderendpoint`,children:c.jsx(t.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc nhà cung cấp an toàn cho trình duyệt và SSR dành cho các `,c.jsx(t.strong,{children:`endpoint backend HTTP/SSE`}),` tùy chỉnh (như `,c.jsx(t.code,{children:`/api/chat`}),`). Khởi tạo `,c.jsx(t.code,{children:`AiEndpoint`}),` với `,c.jsx(t.code,{children:`AiConfigOptions & AiEndpointOptions`}),` và trả về đồng bộ factory nhà cung cấp chuẩn `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), giúp giữ khóa API của nhà cung cấp và system prompt nội bộ hoàn toàn trên máy chủ trong khi vẫn cung cấp đầy đủ API `,c.jsx(t.code,{children:`AiSingle`}),` và `,c.jsx(t.code,{children:`AiChat`}),` ở phía client.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Tạo một thực thể `,c.jsx(t.code,{children:`AiEndpoint(options)`}),` độc lập cho mỗi lần gọi và ủy quyền cho `,c.jsx(t.code,{children:`createFactory()`}),`, đảm bảo không chia sẻ trạng thái có thể thay đổi giữa các lời gọi hoặc các yêu cầu SSR đồng thời.`]}),`
`,c.jsxs(t.li,{children:[`Chạy thuần trên các Web API chuẩn (`,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, `,c.jsx(t.code,{children:`TextDecoder`}),`), không phụ thuộc biến toàn cục của Node.js, DOM hay peer dependency SDK tùy chọn nào.`]}),`
`,c.jsxs(t.li,{children:[`Phân giải URL đích theo thứ tự ưu tiên: `,c.jsx(t.code,{children:`options.endpoint`}),` -> `,c.jsx(t.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(t.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Hỗ trợ sinh nội dung không phát luồng `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(t.code,{children:`+json`}),`, văn bản thuần) và phát luồng `,c.jsx(t.code,{children:`doStream()`}),` (Server-Sent Events, văn bản phân mảnh hoặc dự phòng JSON), loại bỏ trùng lặp header không phân biệt hoa thường và lọc bỏ các khóa header gây ô nhiễm prototype.`]}),`
`,c.jsxs(t.li,{children:[`Tuân thủ hợp đồng `,c.jsx(t.code,{children:`AiProviderWrapper`}),`, có thể gọi trực tiếp hoặc đăng ký vào `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Tùy chọn cấu hình client và ghi đè endpoint:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — URL endpoint backend (dự phòng sang `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, sau đó là `,c.jsx(t.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL endpoint dự phòng khi không chỉ định `,c.jsx(t.code,{children:`endpoint`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — Phương thức HTTP (mặc định `,c.jsx(t.code,{children:`'POST'`}),`; bỏ qua thân yêu cầu và `,c.jsx(t.code,{children:`content-type`}),` với `,c.jsx(t.code,{children:`'GET'`}),` và `,c.jsx(t.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — Chế độ gửi credentials của `,c.jsx(t.code,{children:`fetch`}),` (ví dụ `,c.jsx(t.code,{children:`'include'`}),` cho cookie phiên).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các HTTP header tùy chỉnh được gộp không phân biệt hoa thường với header mặc định và header của từng lời gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — Triển khai `,c.jsx(t.code,{children:`fetch`}),` tùy chỉnh (hữu ích cho SSR, middleware hoặc kiểm thử đơn vị).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Hàm tùy biến thân yêu cầu gửi đi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Hàm phân tích phản hồi JSON/văn bản không phát luồng tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Hàm phân tích sự kiện SSE tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Cài đặt cuộc gọi tùy chọn, bao gồm các ghi đè lồng nhau trong `,c.jsx(t.code,{children:`providerOptions.endpoint`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — Factory nhà cung cấp đồng bộ `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),` tạo các mô hình Vercel AI SDK v4 gắn với endpoint đã cấu hình.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

// Sử dụng factory trực tiếp
const factory = aiProviderEndpoint({
  endpoint: '/api/chat',
  credentials: 'include',
  headers: { 'x-csrf-token': 'token-123' }
})

const model = factory('support-bot')

// Đăng ký trong AiProviders để dùng cùng Ai / AiChat
AiProviders.add('endpoint', aiProviderEndpoint)

const ai = new AiSingle({
  provider: 'endpoint',
  baseURL: '/api/chat',
  model: 'support-bot',
  headers: { 'x-csrf-token': 'token-123' }
})

const reply = await ai.generate('Xin chào từ trình duyệt!')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};