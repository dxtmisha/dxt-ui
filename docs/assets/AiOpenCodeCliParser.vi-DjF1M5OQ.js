import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiOpenCodeCliParser - Trình phân tích đầu ra OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiopencodecliparser`,children:`Lớp AiOpenCodeCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ OpenCode CLI (`,c.jsx(t.code,{children:`opencode run --format json`}),`) và số liệu sử dụng token của OpenCode thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa luồng sự kiện NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(t.code,{children:`step_start`}),` (với `,c.jsx(t.code,{children:`sessionID`}),` không rỗng), `,c.jsx(t.code,{children:`text`}),` (`,c.jsx(t.code,{children:`part.text`}),`), `,c.jsx(t.code,{children:`step_finish`}),` (bỏ qua bước trung gian `,c.jsx(t.code,{children:`'tool-calls'`}),`) và `,c.jsx(t.code,{children:`error`}),` sang `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng văn bản thuần khi tạo phản hồi`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` tổng hợp các sự kiện NDJSON đã nhận diện thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý không phải của OpenCode khi không có sự kiện OpenCode nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` chuyển đổi bộ đếm `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`reasoning`}),` và `,c.jsx(t.code,{children:`cache`}),` (`,c.jsx(t.code,{children:`read`}),` / `,c.jsx(t.code,{children:`write`}),`) sang `,c.jsx(t.code,{children:`AiCliUsage`}),` với tổng `,c.jsx(t.code,{children:`inputTokens.total`}),` và `,c.jsx(t.code,{children:`outputTokens.total`}),`, giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),` và lọc các số không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — trích xuất chi tiết lỗi từ chuỗi `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`error.data.message`}),`, `,c.jsx(t.code,{children:`error.message`}),` hoặc `,c.jsx(t.code,{children:`message`}),` cấp cao nhất và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(t.code,{children:`type`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện OpenCode hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của OpenCode CLI sang đối tượng `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

const parser = new AiOpenCodeCliParser()

const stdout = [
  JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
  JSON.stringify({
    type: 'text',
    sessionID: 'ses_123',
    part: { type: 'text', text: 'Hoàn tất.' }
  }),
  JSON.stringify({
    type: 'step_finish',
    sessionID: 'ses_123',
    part: {
      reason: 'stop',
      tokens: { input: 200, output: 50, reasoning: 10, cache: { read: 100, write: 20 } }
    }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'openai/gpt-4o-mini')

const action = parser.parseStreamLine('{"type":"step_start","sessionID":"ses_123"}')
// { type: 'metadata', id: 'ses_123' }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read?: number`}),` — số lượng token đầu vào được đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write?: number`}),` — số lượng token đầu vào được ghi vào bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — tổng số lượng token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: number`}),` — số lượng token đầu vào không dùng bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: number`}),` — số lượng token văn bản đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: number`}),` — số lượng token suy luận.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — bộ đếm đọc và ghi bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — tên hoặc lớp lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: { message?: string }`}),` — dữ liệu lỗi lồng nhau chứa thông báo chi tiết.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — mã định danh duy nhất của phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messageID?: string`}),` — mã định danh tin nhắn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại phần tử (`,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'step-start'`}),`, `,c.jsx(t.code,{children:`'step-finish'`}),`, `,c.jsx(t.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — nội dung văn bản được tạo trong phần `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: string`}),` — lý do hoàn tất bước (`,c.jsx(t.code,{children:`'stop'`}),`, `,c.jsx(t.code,{children:`'tool-calls'`}),`, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — chi tiết sử dụng token trong phần `,c.jsx(t.code,{children:`step-finish`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'step_start'`}),`, `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'step_finish'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: number`}),` — dấu thời gian Unix tính bằng mili giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`part?: AiOpenCodeCliPart`}),` — dữ liệu phần của sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiOpenCodeCliError | string`}),` — đối tượng hoặc chuỗi lỗi trong sự kiện `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi cấp cao nhất.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};