import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCodexCliParser - Trình phân tích đầu ra OpenAI Codex CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aicodexcliparser`,children:`Lớp AiCodexCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCodexCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ OpenAI Codex CLI (`,c.jsx(t.code,{children:`codex exec --json`}),`) và số liệu sử dụng token của Codex thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa luồng sự kiện NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(t.code,{children:`thread.started`}),` (với `,c.jsx(t.code,{children:`thread_id`}),` không rỗng), `,c.jsx(t.code,{children:`item.completed`}),` (`,c.jsx(t.code,{children:`agent_message`}),`), `,c.jsx(t.code,{children:`turn.completed`}),`, `,c.jsx(t.code,{children:`turn.failed`}),` và `,c.jsx(t.code,{children:`error`}),` cấp cao nhất sang `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng văn bản thuần khi tạo phản hồi`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` tổng hợp các sự kiện NDJSON đã nhận diện thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý không phải của Codex khi không có sự kiện Codex nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` chuyển đổi `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cached_input_tokens`}),` và `,c.jsx(t.code,{children:`output_tokens`}),` sang `,c.jsx(t.code,{children:`AiCliUsage`}),` (giới hạn `,c.jsx(t.code,{children:`noCache`}),` không âm, giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),` và lọc các số không hữu hạn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — ánh xạ sự kiện `,c.jsx(t.code,{children:`turn.failed`}),` và `,c.jsx(t.code,{children:`error`}),` sang chi tiết lỗi kết quả và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(t.code,{children:`type`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện Codex hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của Codex CLI sang đối tượng `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

const parser = new AiCodexCliParser()

const stdout = [
  JSON.stringify({ type: 'thread.started', thread_id: 'thread-42' }),
  JSON.stringify({
    type: 'item.completed',
    item: { id: 'item_1', type: 'agent_message', text: 'Hoàn tất.' }
  }),
  JSON.stringify({
    type: 'turn.completed',
    usage: { input_tokens: 100, cached_input_tokens: 40, output_tokens: 30 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5-codex')

const action = parser.parseStreamLine('{"type":"thread.started","thread_id":"thread-42"}')
// { type: 'metadata', id: 'thread-42' }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — tổng số lượng token đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached_input_tokens?: number`}),` — số lượng token đầu vào được đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — mã định danh duy nhất của phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại phần tử (ví dụ `,c.jsx(t.code,{children:`'agent_message'`}),`, `,c.jsx(t.code,{children:`'reasoning'`}),`, `,c.jsx(t.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — nội dung văn bản cho tin nhắn hoặc suy luận.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi dễ đọc bên trong sự kiện `,c.jsx(t.code,{children:`turn.failed`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'thread.started'`}),`, `,c.jsx(t.code,{children:`'turn.started'`}),`, `,c.jsx(t.code,{children:`'item.completed'`}),`, `,c.jsx(t.code,{children:`'turn.completed'`}),`, `,c.jsx(t.code,{children:`'turn.failed'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thread_id?: string`}),` — mã định danh luồng hội thoại trong sự kiện `,c.jsx(t.code,{children:`thread.started`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: AiCodexCliItem`}),` — dữ liệu phần tử trong các sự kiện `,c.jsx(t.code,{children:`item.*`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCodexCliUsage`}),` — số liệu sử dụng token trong sự kiện `,c.jsx(t.code,{children:`turn.completed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiCodexCliTurnError`}),` — dữ liệu lỗi trong sự kiện `,c.jsx(t.code,{children:`turn.failed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi trong sự kiện `,c.jsx(t.code,{children:`error`}),` cấp cao nhất.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};