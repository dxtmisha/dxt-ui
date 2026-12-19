import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiOpenCodeCliParser - Trình phân tích đầu ra OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiopencodecliparser`,children:`Lớp AiOpenCodeCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiOpenCodeCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ OpenCode CLI (`,c.jsx(n.code,{children:`opencode run --format json`}),`) và số liệu sử dụng token của OpenCode thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa luồng sự kiện NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(n.code,{children:`step_start`}),` (với `,c.jsx(n.code,{children:`sessionID`}),` không rỗng), `,c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`part.text`}),`), `,c.jsx(n.code,{children:`step_finish`}),` (bỏ qua bước trung gian `,c.jsx(n.code,{children:`'tool-calls'`}),`) và `,c.jsx(n.code,{children:`error`}),` sang `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng văn bản thuần khi tạo phản hồi`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` tổng hợp các sự kiện NDJSON đã nhận diện thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý không phải của OpenCode khi không có sự kiện OpenCode nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` chuyển đổi bộ đếm `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`reasoning`}),` và `,c.jsx(n.code,{children:`cache`}),` (`,c.jsx(n.code,{children:`read`}),` / `,c.jsx(n.code,{children:`write`}),`) sang `,c.jsx(n.code,{children:`AiCliUsage`}),` với tổng `,c.jsx(n.code,{children:`inputTokens.total`}),` và `,c.jsx(n.code,{children:`outputTokens.total`}),`, giữ nguyên giá trị `,c.jsx(n.code,{children:`0`}),` và lọc các số không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — trích xuất chi tiết lỗi từ chuỗi `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`error.data.message`}),`, `,c.jsx(n.code,{children:`error.message`}),` hoặc `,c.jsx(n.code,{children:`message`}),` cấp cao nhất và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(n.code,{children:`type`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện OpenCode hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của OpenCode CLI sang đối tượng `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read?: number`}),` — số lượng token đầu vào được đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write?: number`}),` — số lượng token đầu vào được ghi vào bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — tổng số lượng token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: number`}),` — số lượng token đầu vào không dùng bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: number`}),` — số lượng token văn bản đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: number`}),` — số lượng token suy luận.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — bộ đếm đọc và ghi bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — tên hoặc lớp lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: { message?: string }`}),` — dữ liệu lỗi lồng nhau chứa thông báo chi tiết.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — mã định danh duy nhất của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messageID?: string`}),` — mã định danh tin nhắn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại phần tử (`,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'step-start'`}),`, `,c.jsx(n.code,{children:`'step-finish'`}),`, `,c.jsx(n.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — nội dung văn bản được tạo trong phần `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: string`}),` — lý do hoàn tất bước (`,c.jsx(n.code,{children:`'stop'`}),`, `,c.jsx(n.code,{children:`'tool-calls'`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — chi tiết sử dụng token trong phần `,c.jsx(n.code,{children:`step-finish`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'step_start'`}),`, `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'step_finish'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: number`}),` — dấu thời gian Unix tính bằng mili giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`part?: AiOpenCodeCliPart`}),` — dữ liệu phần của sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiOpenCodeCliError | string`}),` — đối tượng hoặc chuỗi lỗi trong sự kiện `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi cấp cao nhất.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};