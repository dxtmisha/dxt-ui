import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiClaudeCliParser - Trình phân tích đầu ra Claude Code CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudecliparser`,children:`Lớp AiClaudeCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` (mở rộng từ `,c.jsx(t.code,{children:`AiCliParser`}),`) và gắn bộ mô tả `,c.jsx(t.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` để phân tích gói kết quả JSON (`,c.jsx(t.code,{children:`claude --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(t.code,{children:`claude --output-format stream-json --verbose --include-partial-messages`}),`) và thống kê token bộ đệm Anthropic thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kế thừa Stream-JSON thống nhất`}),` — chuyên biệt hóa `,c.jsx(t.code,{children:`AiStreamJsonCliParser<AiClaudeCliStreamEvent, AiClaudeCliResultPayload, AiClaudeCliUsage>`}),` với `,c.jsx(t.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'claude-cli'`}),`, `,c.jsx(t.code,{children:`displayName: 'Claude Code CLI'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — nhận diện đúng gói `,c.jsx(t.code,{children:`type: 'result'`}),` của Claude có các khóa sở hữu trực tiếp đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý của người dùng làm nội dung phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích sự kiện SSE lồng nhau của Anthropic`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` trích xuất siêu dữ liệu `,c.jsx(t.code,{children:`system`}),`/`,c.jsx(t.code,{children:`init`}),` (khi `,c.jsx(t.code,{children:`session_id`}),` không rỗng), mảnh `,c.jsx(t.code,{children:`stream_event`}),` (`,c.jsx(t.code,{children:`content_block_delta`}),` / `,c.jsx(t.code,{children:`text_delta`}),`) và sự kiện `,c.jsx(t.code,{children:`result`}),` cuối cùng (bao gồm kiểm tra `,c.jsx(t.code,{children:`is_error`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp token bộ đệm`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` cộng dồn `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),` và `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, bảo toàn giá trị `,c.jsx(t.code,{children:`0`}),`, hỗ trợ đầu vào `,c.jsx(t.code,{children:`Readonly`}),` / `,c.jsx(t.code,{children:`null`}),` và bỏ qua giá trị không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo `,c.jsx(t.code,{children:`is_error: true`}),` và các `,c.jsx(t.code,{children:`subtype`}),` khác `,c.jsx(t.code,{children:`'success'`}),` kèm nội dung rỗng qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'claude-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiClaudeCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(t.code,{children:`type`}),` sở hữu trực tiếp, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện (kế thừa từ `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần (kế thừa từ `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả Claude CLI (kế thừa từ `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiClaudeCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token Claude CLI (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`) sang `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiClaudeCliParser } from '@dxtmisha/ai'

const parser = new AiClaudeCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'sess-1',
    result: 'Hoàn tất.',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 25,
      cache_creation_input_tokens: 15,
      output_tokens: 30
    }
  }),
  'claude-sonnet-4-5'
)

const action = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"sess-1"}')
// { type: 'metadata', id: 'sess-1' }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclaudecliusage`,children:`AiClaudeCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào không lưu bộ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — số lượng token đầu vào đọc từ bộ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — số lượng token đầu vào ghi vào bộ đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclaudecliresultpayload`,children:`AiClaudeCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — phân loại kết quả (ví dụ `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_during_execution'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — cho biết quá trình thực thi có kết thúc bằng lỗi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — văn bản phản hồi được tạo hoặc thông báo lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiClaudeCliUsage`}),` — số liệu sử dụng token thô.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclaudeclistreamevent`,children:`AiClaudeCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'system'`}),`, `,c.jsx(t.code,{children:`'stream_event'`}),`, `,c.jsx(t.code,{children:`'assistant'`}),`, `,c.jsx(t.code,{children:`'user'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — phân loại sự kiện (ví dụ `,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — cho biết sự kiện `,c.jsx(t.code,{children:`result`}),` cuối cùng có báo lỗi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — văn bản kết quả cuối cùng trong sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiClaudeCliUsage`}),` — số liệu token trong sự kiện `,c.jsx(t.code,{children:`result`}),` cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: AiClaudeCliStreamInnerEvent`}),` — sự kiện SSE lồng nhau của Anthropic khi `,c.jsx(t.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};