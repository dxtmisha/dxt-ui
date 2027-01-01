import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiEndpointParser - Trình phân tích phản hồi HTTP & SSE`}),`
`,c.jsx(t.h1,{id:`lớp-aiendpointparser`,children:`Lớp AiEndpointParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiEndpointParser`}),` phân tích các phản hồi JSON hoặc văn bản thuần không phát luồng, khung Server-Sent Events (SSE) thô, dữ liệu `,c.jsx(t.code,{children:`data:`}),` của SSE và thống kê token đơn giản từ backend `,c.jsx(t.code,{children:`AiEndpoint`}),` sang các cấu trúc chuẩn hóa tương thích Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích phản hồi không phát luồng linh hoạt`}),` — trích xuất văn bản phản hồi từ các trường `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`content`}),` hoặc `,c.jsx(t.code,{children:`message`}),` (hoặc chuỗi thuần), kèm `,c.jsx(t.code,{children:`finishReason`}),` đã xác thực, `,c.jsx(t.code,{children:`reasoning`}),` và `,c.jsx(t.code,{children:`usage`}),` tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuân thủ chuẩn WHATWG SSE`}),` — tách các dòng `,c.jsx(t.code,{children:`event:`}),` và `,c.jsx(t.code,{children:`data:`}),` theo cả LF/CRLF, nối nhiều dòng `,c.jsx(t.code,{children:`data:`}),` bằng `,c.jsx(t.code,{children:`\\n`}),` và chỉ loại bỏ tối đa một dấu cách đầu sau `,c.jsx(t.code,{children:`data:`}),` để bảo toàn khoảng trắng đầu của token văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ đa dạng sự kiện SSE`}),` — xử lý `,c.jsx(t.code,{children:`[DONE]`}),`, `,c.jsx(t.code,{children:`finish`}),` / `,c.jsx(t.code,{children:`done`}),`, `,c.jsx(t.code,{children:`reasoning`}),` / `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`error`}),`, các delta văn bản (`,c.jsx(t.code,{children:`delta`}),` / `,c.jsx(t.code,{children:`text`}),` / `,c.jsx(t.code,{children:`content`}),`), chuỗi JSON và văn bản thuần dự phòng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook tùy chỉnh`}),` — hỗ trợ các hàm tùy chọn `,c.jsx(t.code,{children:`parseResponse`}),` và `,c.jsx(t.code,{children:`parseSseEvent`}),` được sao chép bảo vệ trong hàm khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu cho trình duyệt & SSR`}),` — thuần TypeScript, không phụ thuộc DOM hay API riêng của Node.js.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — các hook phân tích tùy chọn từ `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phân-tích--chuẩn-hóa`,children:`Phân tích & Chuẩn hóa`}),`
`,c.jsx(t.h4,{id:`parsegeneratepayload`,children:c.jsx(t.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(t.p,{children:[`Phân tích nội dung phản hồi JSON hoặc văn bản thuần không phát luồng thành `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),` chuẩn hóa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: unknown`}),` — đối tượng JSON đã phân tích hoặc chuỗi văn bản thuần từ backend.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),` — dữ liệu chuẩn hóa gồm `,c.jsx(t.code,{children:`text`}),` và các trường tùy chọn `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`finishReason`}),` đã xác thực và `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Đơn hàng đã được xác nhận',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(t.h4,{id:`parsessechunk`,children:c.jsx(t.code,{children:`parseSseChunk`})}),`
`,c.jsxs(t.p,{children:[`Phân tích chuỗi dữ liệu `,c.jsx(t.code,{children:`data:`}),` của một sự kiện SSE thành `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`finish`}),` hoặc `,c.jsx(t.code,{children:`error`}),`), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu rỗng/bỏ qua.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — chuỗi dữ liệu SSE thô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — tên sự kiện SSE `,c.jsx(t.code,{children:`event:`}),` tùy chọn dùng làm loại dự phòng khi JSON không có trường `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — mảnh luồng đã chuẩn hóa hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Đang suy luận..."}')
// { type: 'reasoning', text: 'Đang suy luận...' }
`})}),`
`,c.jsx(t.h4,{id:`parsesseframe`,children:c.jsx(t.code,{children:`parseSseFrame`})}),`
`,c.jsxs(t.p,{children:[`Phân tích khung SSE thô gồm các dòng `,c.jsx(t.code,{children:`event:`}),` và `,c.jsx(t.code,{children:`data:`}),` thành `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),`. Bỏ qua các khung rỗng hoặc chỉ có bình luận mà không có dòng `,c.jsx(t.code,{children:`data:`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`frame: string`}),` — văn bản khung SSE thô được ngăn cách bởi dòng trống.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — mảnh luồng đã chuẩn hóa hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(t.h4,{id:`tosdkusage`,children:c.jsx(t.code,{children:`toSdkUsage`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi bộ đếm token đơn giản (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`) sang đối tượng `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) chuẩn hóa của Vercel AI SDK v4 thông qua `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — bộ đếm token tùy chọn từ endpoint.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — thống kê token chuẩn hóa theo Vercel AI SDK v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiendpointresponsepayload`,children:c.jsx(t.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — văn bản phản hồi của trợ lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: string`}),` — văn bản suy luận tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — lý do kết thúc đã xác thực tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — bộ đếm token tùy chọn.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};