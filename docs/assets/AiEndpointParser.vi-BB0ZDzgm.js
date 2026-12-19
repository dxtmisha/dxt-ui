import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiEndpointParser - Trình phân tích phản hồi HTTP & SSE`}),`
`,c.jsx(n.h1,{id:`lớp-aiendpointparser`,children:`Lớp AiEndpointParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiEndpointParser`}),` phân tích các phản hồi JSON hoặc văn bản thuần không phát luồng, khung Server-Sent Events (SSE) thô, dữ liệu `,c.jsx(n.code,{children:`data:`}),` của SSE và thống kê token đơn giản từ backend `,c.jsx(n.code,{children:`AiEndpoint`}),` sang các cấu trúc chuẩn hóa tương thích Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích phản hồi không phát luồng linh hoạt`}),` — trích xuất văn bản phản hồi từ các trường `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`content`}),` hoặc `,c.jsx(n.code,{children:`message`}),` (hoặc chuỗi thuần), kèm `,c.jsx(n.code,{children:`finishReason`}),` đã xác thực, `,c.jsx(n.code,{children:`reasoning`}),` và `,c.jsx(n.code,{children:`usage`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuân thủ chuẩn WHATWG SSE`}),` — tách các dòng `,c.jsx(n.code,{children:`event:`}),` và `,c.jsx(n.code,{children:`data:`}),` theo cả LF/CRLF, nối nhiều dòng `,c.jsx(n.code,{children:`data:`}),` bằng `,c.jsx(n.code,{children:`\\n`}),` và chỉ loại bỏ tối đa một dấu cách đầu sau `,c.jsx(n.code,{children:`data:`}),` để bảo toàn khoảng trắng đầu của token văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đa dạng sự kiện SSE`}),` — xử lý `,c.jsx(n.code,{children:`[DONE]`}),`, `,c.jsx(n.code,{children:`finish`}),` / `,c.jsx(n.code,{children:`done`}),`, `,c.jsx(n.code,{children:`reasoning`}),` / `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`error`}),`, các delta văn bản (`,c.jsx(n.code,{children:`delta`}),` / `,c.jsx(n.code,{children:`text`}),` / `,c.jsx(n.code,{children:`content`}),`), chuỗi JSON và văn bản thuần dự phòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hook tùy chỉnh`}),` — hỗ trợ các hàm tùy chọn `,c.jsx(n.code,{children:`parseResponse`}),` và `,c.jsx(n.code,{children:`parseSseEvent`}),` được sao chép bảo vệ trong hàm khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu cho trình duyệt & SSR`}),` — thuần TypeScript, không phụ thuộc DOM hay API riêng của Node.js.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — các hook phân tích tùy chọn từ `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phân-tích--chuẩn-hóa`,children:`Phân tích & Chuẩn hóa`}),`
`,c.jsx(n.h4,{id:`parsegeneratepayload`,children:c.jsx(n.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(n.p,{children:[`Phân tích nội dung phản hồi JSON hoặc văn bản thuần không phát luồng thành `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),` chuẩn hóa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: unknown`}),` — đối tượng JSON đã phân tích hoặc chuỗi văn bản thuần từ backend.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),` — dữ liệu chuẩn hóa gồm `,c.jsx(n.code,{children:`text`}),` và các trường tùy chọn `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`finishReason`}),` đã xác thực và `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Đơn hàng đã được xác nhận',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(n.h4,{id:`parsessechunk`,children:c.jsx(n.code,{children:`parseSseChunk`})}),`
`,c.jsxs(n.p,{children:[`Phân tích chuỗi dữ liệu `,c.jsx(n.code,{children:`data:`}),` của một sự kiện SSE thành `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`finish`}),` hoặc `,c.jsx(n.code,{children:`error`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu rỗng/bỏ qua.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — chuỗi dữ liệu SSE thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — tên sự kiện SSE `,c.jsx(n.code,{children:`event:`}),` tùy chọn dùng làm loại dự phòng khi JSON không có trường `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — mảnh luồng đã chuẩn hóa hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Đang suy luận..."}')
// { type: 'reasoning', text: 'Đang suy luận...' }
`})}),`
`,c.jsx(n.h4,{id:`parsesseframe`,children:c.jsx(n.code,{children:`parseSseFrame`})}),`
`,c.jsxs(n.p,{children:[`Phân tích khung SSE thô gồm các dòng `,c.jsx(n.code,{children:`event:`}),` và `,c.jsx(n.code,{children:`data:`}),` thành `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),`. Bỏ qua các khung rỗng hoặc chỉ có bình luận mà không có dòng `,c.jsx(n.code,{children:`data:`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: string`}),` — văn bản khung SSE thô được ngăn cách bởi dòng trống.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — mảnh luồng đã chuẩn hóa hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(n.h4,{id:`tosdkusage`,children:c.jsx(n.code,{children:`toSdkUsage`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi bộ đếm token đơn giản (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`) sang đối tượng `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) chuẩn hóa của Vercel AI SDK v4 thông qua `,c.jsx(n.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — bộ đếm token tùy chọn từ endpoint.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — thống kê token chuẩn hóa theo Vercel AI SDK v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiendpointresponsepayload`,children:c.jsx(n.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — văn bản phản hồi của trợ lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: string`}),` — văn bản suy luận tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — lý do kết thúc đã xác thực tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — bộ đếm token tùy chọn.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};