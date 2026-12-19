import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCursorCliParser - Trình phân tích đầu ra Cursor Agent CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aicursorcliparser`,children:`Lớp AiCursorCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCursorCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (mở rộng từ `,c.jsx(n.code,{children:`AiCliParser`}),`) và gắn bộ mô tả `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` để phân tích gói kết quả JSON của Cursor Agent CLI (`,c.jsx(n.code,{children:`agent --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(n.code,{children:`agent --output-format stream-json --stream-partial-output`}),`), các khối nội dung tin nhắn `,c.jsx(n.code,{children:`assistant`}),` đặc thù của Cursor và số liệu token thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa Stream-JSON thống nhất`}),` — chuyên biệt hóa `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiCursorCliStreamEvent, AiCursorCliResultPayload, AiCursorCliUsage>`}),` với `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Cursor Agent CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Trích xuất sự kiện `,c.jsx(n.code,{children:`assistant`}),` của Cursor`]}),` — ghi đè `,c.jsx(n.code,{children:`parseExtraStreamEvent()`}),` để trích xuất các mảnh `,c.jsx(n.code,{children:`text-delta`}),` không rỗng từ sự kiện `,c.jsx(n.code,{children:`type: 'assistant'`}),`, hỗ trợ cả `,c.jsx(n.code,{children:`message.content`}),` dạng chuỗi thuần và mảng các khối `,c.jsx(n.code,{children:`{ type: 'text', text }`}),` đồng thời bỏ qua an toàn các phần tử không phải văn bản hoặc sai cấu trúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ kép các mảnh luồng`}),` — xử lý cả tin nhắn `,c.jsx(n.code,{children:`assistant`}),` của Cursor và sự kiện lồng nhau `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) bên cạnh siêu dữ liệu phiên `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` và sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — nhận diện đúng gói `,c.jsx(n.code,{children:`type: 'result'`}),` của Cursor có các khóa sở hữu trực tiếp đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý của người dùng làm nội dung phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp token bộ đệm`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` cộng dồn `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),` và `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, bảo toàn giá trị `,c.jsx(n.code,{children:`0`}),`, hỗ trợ đầu vào `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` và bỏ qua giá trị không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo `,c.jsx(n.code,{children:`is_error: true`}),` và các `,c.jsx(n.code,{children:`subtype`}),` khác `,c.jsx(n.code,{children:`'success'`}),` kèm nội dung rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCursorCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(n.code,{children:`type`}),` sở hữu trực tiếp, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả Cursor Agent CLI (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCursorCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token Cursor Agent CLI (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) sang `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-được-bảo-vệ`,children:`Phương thức được bảo vệ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseExtraStreamEvent(event: AiCursorCliStreamEvent): AiCliStreamAction | undefined`}),` — Xử lý các sự kiện luồng Cursor `,c.jsx(n.code,{children:`type === 'assistant'`}),` và trả về `,c.jsx(n.code,{children:`{ type: 'text-delta', delta }`}),` khi văn bản trích xuất không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string`}),` — Trích xuất và ghép nối văn bản từ payload tin nhắn `,c.jsx(n.code,{children:`assistant`}),` của Cursor (chuỗi hoặc mảng phần tử `,c.jsx(n.code,{children:`{ type: 'text', text }`}),`), trả về `,c.jsx(n.code,{children:`''`}),` cho đầu vào nullish, rỗng hoặc không phải văn bản.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCursorCliParser } from '@dxtmisha/ai'

const parser = new AiCursorCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'cursor-sess-1',
    result: 'Phản hồi từ Cursor',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 30,
      cache_creation_input_tokens: 10,
      output_tokens: 45
    }
  }),
  'gpt-5'
)

const action = parser.parseStreamLine(
  JSON.stringify({
    type: 'assistant',
    message: {
      role: 'assistant',
      content: [{ type: 'text', text: 'Xin chào Cursor!' }]
    }
  })
)
// { type: 'text-delta', delta: 'Xin chào Cursor!' }
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aicursorcliusage`,children:`AiCursorCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào không lưu bộ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — số lượng token đầu vào đọc từ bộ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — số lượng token đầu vào ghi vào bộ đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliresultpayload`,children:`AiCursorCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — phân loại kết quả (ví dụ `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — cho biết quá trình thực thi có kết thúc bằng lỗi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — văn bản phản hồi được tạo hoặc thông báo lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — số liệu sử dụng token thô.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclimessagecontentpart`,children:`AiCursorCliMessageContentPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại phần nội dung (ví dụ `,c.jsx(n.code,{children:`'text'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — nội dung văn bản.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliassistantmessage`,children:`AiCursorCliAssistantMessage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — vai trò tin nhắn (`,c.jsx(n.code,{children:`'assistant'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: AiCursorCliMessageContentPart[] | string`}),` — mảng các phần nội dung hoặc chuỗi văn bản trực tiếp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamdelta`,children:`AiCursorCliStreamDelta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại mảnh delta (ví dụ `,c.jsx(n.code,{children:`'text_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — mảnh văn bản tăng dần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreaminnerevent`,children:`AiCursorCliStreamInnerEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện bên trong (ví dụ `,c.jsx(n.code,{children:`'content_block_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: AiCursorCliStreamDelta`}),` — dữ liệu mảnh tăng dần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamevent`,children:`AiCursorCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'thinking'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'tool_call'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — phân loại sự kiện (ví dụ `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — cho biết sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng có báo lỗi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — văn bản kết quả cuối cùng trong sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — số liệu token trong sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: AiCursorCliAssistantMessage`}),` — dữ liệu tin nhắn trợ lý khi `,c.jsx(n.code,{children:`type === 'assistant'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiCursorCliStreamInnerEvent`}),` — sự kiện luồng lồng nhau khi `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};