import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCodexCliParser - Trình phân tích đầu ra OpenAI Codex CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aicodexcliparser`,children:`Lớp AiCodexCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCodexCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ OpenAI Codex CLI (`,c.jsx(n.code,{children:`codex exec --json`}),`) và số liệu sử dụng token của Codex thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa luồng sự kiện NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(n.code,{children:`thread.started`}),` (với `,c.jsx(n.code,{children:`thread_id`}),` không rỗng), `,c.jsx(n.code,{children:`item.completed`}),` (`,c.jsx(n.code,{children:`agent_message`}),`), `,c.jsx(n.code,{children:`turn.completed`}),`, `,c.jsx(n.code,{children:`turn.failed`}),` và `,c.jsx(n.code,{children:`error`}),` cấp cao nhất sang `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng văn bản thuần khi tạo phản hồi`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` tổng hợp các sự kiện NDJSON đã nhận diện thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, đồng thời giữ nguyên văn bản thuần, mảng JSON và JSON tùy ý không phải của Codex khi không có sự kiện Codex nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` chuyển đổi `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cached_input_tokens`}),` và `,c.jsx(n.code,{children:`output_tokens`}),` sang `,c.jsx(n.code,{children:`AiCliUsage`}),` (giới hạn `,c.jsx(n.code,{children:`noCache`}),` không âm, giữ nguyên giá trị `,c.jsx(n.code,{children:`0`}),` và lọc các số không hữu hạn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — ánh xạ sự kiện `,c.jsx(n.code,{children:`turn.failed`}),` và `,c.jsx(n.code,{children:`error`}),` sang chi tiết lỗi kết quả và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(n.code,{children:`type`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện Codex hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của Codex CLI sang đối tượng `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — tổng số lượng token đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached_input_tokens?: number`}),` — số lượng token đầu vào được đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — mã định danh duy nhất của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại phần tử (ví dụ `,c.jsx(n.code,{children:`'agent_message'`}),`, `,c.jsx(n.code,{children:`'reasoning'`}),`, `,c.jsx(n.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — nội dung văn bản cho tin nhắn hoặc suy luận.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi dễ đọc bên trong sự kiện `,c.jsx(n.code,{children:`turn.failed`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'thread.started'`}),`, `,c.jsx(n.code,{children:`'turn.started'`}),`, `,c.jsx(n.code,{children:`'item.completed'`}),`, `,c.jsx(n.code,{children:`'turn.completed'`}),`, `,c.jsx(n.code,{children:`'turn.failed'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thread_id?: string`}),` — mã định danh luồng hội thoại trong sự kiện `,c.jsx(n.code,{children:`thread.started`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: AiCodexCliItem`}),` — dữ liệu phần tử trong các sự kiện `,c.jsx(n.code,{children:`item.*`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCodexCliUsage`}),` — số liệu sử dụng token trong sự kiện `,c.jsx(n.code,{children:`turn.completed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiCodexCliTurnError`}),` — dữ liệu lỗi trong sự kiện `,c.jsx(n.code,{children:`turn.failed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi trong sự kiện `,c.jsx(n.code,{children:`error`}),` cấp cao nhất.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};