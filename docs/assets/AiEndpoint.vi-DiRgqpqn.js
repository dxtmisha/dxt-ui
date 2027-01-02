import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiEndpoint - Nhà cung cấp Proxy HTTP & SSE`}),`
`,c.jsx(t.h1,{id:`lớp-aiendpoint`,children:`Lớp AiEndpoint`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiEndpoint`}),` là nhà cung cấp proxy backend HTTP/SSE an toàn cho trình duyệt và SSR, triển khai hợp đồng `,c.jsx(t.code,{children:`LanguageModel`}),` của Vercel AI SDK v4. Lớp định tuyến các yêu cầu không phát luồng (`,c.jsx(t.code,{children:`generateText()`}),`) và phát luồng (`,c.jsx(t.code,{children:`streamText()`}),`) qua một endpoint backend tùy chỉnh của ứng dụng (như `,c.jsx(t.code,{children:`/api/chat`}),`) để khóa API của nhà cung cấp và prompt nội bộ không bao giờ bị lộ trong bundle phía trình duyệt.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn cho trình duyệt & SSR`}),` — xây dựng thuần trên các Web API chuẩn (`,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, `,c.jsx(t.code,{children:`TextDecoder`}),`), không phụ thuộc biến toàn cục của Node.js hay DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầy đủ hợp đồng Vercel AI SDK v4`}),` — tạo các thể hiện `,c.jsx(t.code,{children:`LanguageModel`}),` hỗ trợ cả `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(t.code,{children:`+json`}),` / văn bản thuần) và `,c.jsx(t.code,{children:`doStream()`}),` (SSE / văn bản phân mảnh / dự phòng JSON).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất tùy chọn & header an toàn`}),` — phân giải `,c.jsx(t.code,{children:`endpoint`}),` / `,c.jsx(t.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(t.code,{children:`baseURL`}),` không ghi đè mất dữ liệu, loại bỏ trùng lặp HTTP header không phân biệt hoa thường và lọc khóa prototype nguy hiểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hủy luồng sạch sẽ`}),` — đánh dấu đóng `,c.jsx(t.code,{children:`AiStreamWriter`}),` và hủy/giải phóng `,c.jsx(t.code,{children:`reader`}),` nguồn khi người dùng hủy luồng mà không gây lỗi `,c.jsx(t.code,{children:`ERR_INVALID_STATE`}),` hay phân tích khung SSE bị cắt cụt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook giao thức tùy chỉnh`}),` — hỗ trợ các hàm tùy biến `,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`buildBody`}),`, `,c.jsx(t.code,{children:`parseResponse`}),` và `,c.jsx(t.code,{children:`parseSseEvent`}),` qua `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — cấu hình client và các tùy chọn ghi đè của endpoint (hỗ trợ `,c.jsx(t.code,{children:`options.providerOptions.endpoint`}),` lồng nhau và dự phòng `,c.jsx(t.code,{children:`baseURL`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`trình-phân-tích--nhà-máy-mô-hình`,children:`Trình phân tích & Nhà máy mô hình`}),`
`,c.jsx(t.h4,{id:`getparser`,children:c.jsx(t.code,{children:`getParser`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lười và trả về thể hiện `,c.jsx(t.code,{children:`AiEndpointParser`}),` gắn với các hook `,c.jsx(t.code,{children:`parseResponse`}),` và `,c.jsx(t.code,{children:`parseSseEvent`}),` của endpoint.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiEndpointParser`}),` — thể hiện trình phân tích phản hồi và sự kiện SSE đã lưu đệm.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Trả về hàm nhà máy nhà cung cấp Vercel AI SDK (`,c.jsx(t.code,{children:`AiProviderFactory`}),`) dùng để tạo các thể hiện `,c.jsx(t.code,{children:`LanguageModel`}),` gắn với endpoint này.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — hàm nhà máy nhà cung cấp `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Tạo mô hình ngôn ngữ tương thích Vercel AI SDK v4 (`,c.jsx(t.code,{children:`AiCliLanguageModel`}),`) gắn với mã định danh mô hình được chỉ định (mặc định là `,c.jsx(t.code,{children:`'default'`}),` khi bỏ trống hoặc chỉ gồm khoảng trắng).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string = ''`}),` — mã định danh mô hình mục tiêu (mặc định `,c.jsx(t.code,{children:`'default'`}),` nếu rỗng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — mô hình ngôn ngữ Vercel AI SDK v4 triển khai `,c.jsx(t.code,{children:`doGenerate()`}),` và `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiendpointoptions`,children:c.jsx(t.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — URL endpoint backend (dự phòng sang `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, sau đó `,c.jsx(t.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — phương thức HTTP (mặc định `,c.jsx(t.code,{children:`'POST'`}),`; bỏ qua phần thân yêu cầu với `,c.jsx(t.code,{children:`'GET'`}),` và `,c.jsx(t.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — chế độ gửi credentials của `,c.jsx(t.code,{children:`fetch`}),` (ví dụ `,c.jsx(t.code,{children:`'include'`}),` cho cookie phiên).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — các HTTP header bổ sung được hợp nhất không phân biệt hoa thường với header mặc định và header của từng lời gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — triển khai `,c.jsx(t.code,{children:`fetch`}),` tùy chỉnh cho SSR, middleware hoặc kiểm thử đơn vị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — hàm tùy biến thân yêu cầu gửi đi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — hàm phân tích tùy chỉnh cho phản hồi không phát luồng và phản hồi JSON dự phòng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — hàm phân tích sự kiện SSE tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiendpointrequestpayload`,children:c.jsx(t.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — mã định danh mô hình đã phân giải (`,c.jsx(t.code,{children:`'default'`}),` nếu không truyền).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: boolean`}),` — `,c.jsx(t.code,{children:`true`}),` cho `,c.jsx(t.code,{children:`doStream()`}),`, `,c.jsx(t.code,{children:`false`}),` cho `,c.jsx(t.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: unknown[]`}),` — danh sách tin nhắn prompt đã tuần tự hóa theo định dạng Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Record<string, unknown>`}),` — các tùy chọn sinh nội dung đã xác định ở cấp lời gọi (đã loại bỏ `,c.jsx(t.code,{children:`abortSignal`}),` và `,c.jsx(t.code,{children:`headers`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};