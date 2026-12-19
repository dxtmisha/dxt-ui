import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiEndpoint - Nhà cung cấp Proxy HTTP & SSE`}),`
`,c.jsx(n.h1,{id:`lớp-aiendpoint`,children:`Lớp AiEndpoint`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiEndpoint`}),` là nhà cung cấp proxy backend HTTP/SSE an toàn cho trình duyệt và SSR, triển khai hợp đồng `,c.jsx(n.code,{children:`LanguageModel`}),` của Vercel AI SDK v4. Lớp định tuyến các yêu cầu không phát luồng (`,c.jsx(n.code,{children:`generateText()`}),`) và phát luồng (`,c.jsx(n.code,{children:`streamText()`}),`) qua một endpoint backend tùy chỉnh của ứng dụng (như `,c.jsx(n.code,{children:`/api/chat`}),`) để khóa API của nhà cung cấp và prompt nội bộ không bao giờ bị lộ trong bundle phía trình duyệt.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn cho trình duyệt & SSR`}),` — xây dựng thuần trên các Web API chuẩn (`,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, `,c.jsx(n.code,{children:`TextDecoder`}),`), không phụ thuộc biến toàn cục của Node.js hay DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầy đủ hợp đồng Vercel AI SDK v4`}),` — tạo các thể hiện `,c.jsx(n.code,{children:`LanguageModel`}),` hỗ trợ cả `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(n.code,{children:`+json`}),` / văn bản thuần) và `,c.jsx(n.code,{children:`doStream()`}),` (SSE / văn bản phân mảnh / dự phòng JSON).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất tùy chọn & header an toàn`}),` — phân giải `,c.jsx(n.code,{children:`endpoint`}),` / `,c.jsx(n.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(n.code,{children:`baseURL`}),` không ghi đè mất dữ liệu, loại bỏ trùng lặp HTTP header không phân biệt hoa thường và lọc khóa prototype nguy hiểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hủy luồng sạch sẽ`}),` — đánh dấu đóng `,c.jsx(n.code,{children:`AiStreamWriter`}),` và hủy/giải phóng `,c.jsx(n.code,{children:`reader`}),` nguồn khi người dùng hủy luồng mà không gây lỗi `,c.jsx(n.code,{children:`ERR_INVALID_STATE`}),` hay phân tích khung SSE bị cắt cụt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hook giao thức tùy chỉnh`}),` — hỗ trợ các hàm tùy biến `,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`buildBody`}),`, `,c.jsx(n.code,{children:`parseResponse`}),` và `,c.jsx(n.code,{children:`parseSseEvent`}),` qua `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — cấu hình client và các tùy chọn ghi đè của endpoint (hỗ trợ `,c.jsx(n.code,{children:`options.providerOptions.endpoint`}),` lồng nhau và dự phòng `,c.jsx(n.code,{children:`baseURL`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trình-phân-tích--nhà-máy-mô-hình`,children:`Trình phân tích & Nhà máy mô hình`}),`
`,c.jsx(n.h4,{id:`getparser`,children:c.jsx(n.code,{children:`getParser`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lười và trả về thể hiện `,c.jsx(n.code,{children:`AiEndpointParser`}),` gắn với các hook `,c.jsx(n.code,{children:`parseResponse`}),` và `,c.jsx(n.code,{children:`parseSseEvent`}),` của endpoint.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiEndpointParser`}),` — thể hiện trình phân tích phản hồi và sự kiện SSE đã lưu đệm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Trả về hàm nhà máy nhà cung cấp Vercel AI SDK (`,c.jsx(n.code,{children:`AiProviderFactory`}),`) dùng để tạo các thể hiện `,c.jsx(n.code,{children:`LanguageModel`}),` gắn với endpoint này.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — hàm nhà máy nhà cung cấp `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Tạo mô hình ngôn ngữ tương thích Vercel AI SDK v4 (`,c.jsx(n.code,{children:`AiCliLanguageModel`}),`) gắn với mã định danh mô hình được chỉ định (mặc định là `,c.jsx(n.code,{children:`'default'`}),` khi bỏ trống hoặc chỉ gồm khoảng trắng).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string = ''`}),` — mã định danh mô hình mục tiêu (mặc định `,c.jsx(n.code,{children:`'default'`}),` nếu rỗng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — mô hình ngôn ngữ Vercel AI SDK v4 triển khai `,c.jsx(n.code,{children:`doGenerate()`}),` và `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiendpointoptions`,children:c.jsx(n.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — URL endpoint backend (dự phòng sang `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, sau đó `,c.jsx(n.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — phương thức HTTP (mặc định `,c.jsx(n.code,{children:`'POST'`}),`; bỏ qua phần thân yêu cầu với `,c.jsx(n.code,{children:`'GET'`}),` và `,c.jsx(n.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — chế độ gửi credentials của `,c.jsx(n.code,{children:`fetch`}),` (ví dụ `,c.jsx(n.code,{children:`'include'`}),` cho cookie phiên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — các HTTP header bổ sung được hợp nhất không phân biệt hoa thường với header mặc định và header của từng lời gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — triển khai `,c.jsx(n.code,{children:`fetch`}),` tùy chỉnh cho SSR, middleware hoặc kiểm thử đơn vị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — hàm tùy biến thân yêu cầu gửi đi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — hàm phân tích tùy chỉnh cho phản hồi không phát luồng và phản hồi JSON dự phòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — hàm phân tích sự kiện SSE tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiendpointrequestpayload`,children:c.jsx(n.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — mã định danh mô hình đã phân giải (`,c.jsx(n.code,{children:`'default'`}),` nếu không truyền).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: boolean`}),` — `,c.jsx(n.code,{children:`true`}),` cho `,c.jsx(n.code,{children:`doStream()`}),`, `,c.jsx(n.code,{children:`false`}),` cho `,c.jsx(n.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: unknown[]`}),` — danh sách tin nhắn prompt đã tuần tự hóa theo định dạng Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Record<string, unknown>`}),` — các tùy chọn sinh nội dung đã xác định ở cấp lời gọi (đã loại bỏ `,c.jsx(n.code,{children:`abortSignal`}),` và `,c.jsx(n.code,{children:`headers`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};