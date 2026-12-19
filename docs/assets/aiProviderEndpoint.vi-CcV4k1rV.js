import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderEndpoint - Factory nhà cung cấp Endpoint HTTP & SSE`}),`
`,c.jsx(n.h1,{id:`aiproviderendpoint`,children:c.jsx(n.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc nhà cung cấp an toàn cho trình duyệt và SSR dành cho các `,c.jsx(n.strong,{children:`endpoint backend HTTP/SSE`}),` tùy chỉnh (như `,c.jsx(n.code,{children:`/api/chat`}),`). Khởi tạo `,c.jsx(n.code,{children:`AiEndpoint`}),` với `,c.jsx(n.code,{children:`AiConfigOptions & AiEndpointOptions`}),` và trả về đồng bộ factory nhà cung cấp chuẩn `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), giúp giữ khóa API của nhà cung cấp và system prompt nội bộ hoàn toàn trên máy chủ trong khi vẫn cung cấp đầy đủ API `,c.jsx(n.code,{children:`AiSingle`}),` và `,c.jsx(n.code,{children:`AiChat`}),` ở phía client.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Tạo một thực thể `,c.jsx(n.code,{children:`AiEndpoint(options)`}),` độc lập cho mỗi lần gọi và ủy quyền cho `,c.jsx(n.code,{children:`createFactory()`}),`, đảm bảo không chia sẻ trạng thái có thể thay đổi giữa các lời gọi hoặc các yêu cầu SSR đồng thời.`]}),`
`,c.jsxs(n.li,{children:[`Chạy thuần trên các Web API chuẩn (`,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, `,c.jsx(n.code,{children:`TextDecoder`}),`), không phụ thuộc biến toàn cục của Node.js, DOM hay peer dependency SDK tùy chọn nào.`]}),`
`,c.jsxs(n.li,{children:[`Phân giải URL đích theo thứ tự ưu tiên: `,c.jsx(n.code,{children:`options.endpoint`}),` -> `,c.jsx(n.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(n.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Hỗ trợ sinh nội dung không phát luồng `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(n.code,{children:`+json`}),`, văn bản thuần) và phát luồng `,c.jsx(n.code,{children:`doStream()`}),` (Server-Sent Events, văn bản phân mảnh hoặc dự phòng JSON), loại bỏ trùng lặp header không phân biệt hoa thường và lọc bỏ các khóa header gây ô nhiễm prototype.`]}),`
`,c.jsxs(n.li,{children:[`Tuân thủ hợp đồng `,c.jsx(n.code,{children:`AiProviderWrapper`}),`, có thể gọi trực tiếp hoặc đăng ký vào `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Tùy chọn cấu hình client và ghi đè endpoint:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — URL endpoint backend (dự phòng sang `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, sau đó là `,c.jsx(n.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL endpoint dự phòng khi không chỉ định `,c.jsx(n.code,{children:`endpoint`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — Phương thức HTTP (mặc định `,c.jsx(n.code,{children:`'POST'`}),`; bỏ qua thân yêu cầu và `,c.jsx(n.code,{children:`content-type`}),` với `,c.jsx(n.code,{children:`'GET'`}),` và `,c.jsx(n.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — Chế độ gửi credentials của `,c.jsx(n.code,{children:`fetch`}),` (ví dụ `,c.jsx(n.code,{children:`'include'`}),` cho cookie phiên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các HTTP header tùy chỉnh được gộp không phân biệt hoa thường với header mặc định và header của từng lời gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — Triển khai `,c.jsx(n.code,{children:`fetch`}),` tùy chỉnh (hữu ích cho SSR, middleware hoặc kiểm thử đơn vị).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Hàm tùy biến thân yêu cầu gửi đi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Hàm phân tích phản hồi JSON/văn bản không phát luồng tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Hàm phân tích sự kiện SSE tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Cài đặt cuộc gọi tùy chọn, bao gồm các ghi đè lồng nhau trong `,c.jsx(n.code,{children:`providerOptions.endpoint`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — Factory nhà cung cấp đồng bộ `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),` tạo các mô hình Vercel AI SDK v4 gắn với endpoint đã cấu hình.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};