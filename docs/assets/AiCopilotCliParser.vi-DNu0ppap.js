import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCopilotCliParser - Trình phân tích đầu ra GitHub Copilot CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aicopilotcliparser`,children:`Lớp AiCopilotCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCopilotCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ GitHub Copilot CLI (`,c.jsx(t.code,{children:`copilot -p ... --output-format json`}),`) và số liệu sử dụng token của Copilot thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa luồng NDJSON không trùng lặp`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(t.code,{children:`session.start`}),` (với `,c.jsx(t.code,{children:`sessionId`}),` không rỗng), các đoạn tăng dần `,c.jsx(t.code,{children:`assistant.message_delta`}),` (`,c.jsx(t.code,{children:`text-delta`}),`), văn bản dự phòng cuối cùng `,c.jsx(t.code,{children:`assistant.message`}),` (`,c.jsx(t.code,{children:`result.response`}),`), `,c.jsx(t.code,{children:`session.error`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),`, `,c.jsx(t.code,{children:`session.shutdown`}),` và `,c.jsx(t.code,{children:`result`}),` sang `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp một lượt cho tạo phản hồi`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` phân tích mỗi dòng NDJSON đúng một lần qua `,c.jsx(t.code,{children:`parseStreamEvent()`}),` và `,c.jsx(t.code,{children:`parseEventAction()`}),`, ưu tiên các đoạn `,c.jsx(t.code,{children:`assistant.message_delta`}),` không rỗng, dự phòng bằng `,c.jsx(t.code,{children:`assistant.message`}),` khi không có delta không rỗng và giữ nguyên văn bản thuần khi không có sự kiện Copilot nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` hỗ trợ cả bộ đếm camelCase (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`cacheReadTokens`}),`, `,c.jsx(t.code,{children:`cacheWriteTokens`}),`) và snake_case (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`), giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),` và lọc các số không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — ánh xạ `,c.jsx(t.code,{children:`session.error`}),` và `,c.jsx(t.code,{children:`result.exitCode`}),` khác 0 sang chi tiết lỗi kết quả, giữ nguyên trạng thái `,c.jsx(t.code,{children:`'error'`}),` trước sự kiện `,c.jsx(t.code,{children:`session.shutdown`}),` tiếp theo và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(t.code,{children:`type`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện Copilot hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của Copilot CLI sang đối tượng `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

const parser = new AiCopilotCliParser()

const stdout = [
  JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-sess-1' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Xin chào ' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot' } }),
  JSON.stringify({ type: 'assistant.message', data: { content: 'Xin chào Copilot' } }),
  JSON.stringify({
    type: 'result',
    exitCode: 0,
    usage: { inputTokens: 120, cacheReadTokens: 40, outputTokens: 35 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5')

const action = parser.parseStreamLine('{"type":"assistant.message","data":{"content":"Xin chào Copilot"}}')
// { type: 'result', response: 'Xin chào Copilot' }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens?: number`}),` — số lượng token đầu vào (biến thể `,c.jsx(t.code,{children:`inputTokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens?: number`}),` — số lượng token đầu ra (biến thể `,c.jsx(t.code,{children:`outputTokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheReadTokens?: number`}),` — số lượng token đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheWriteTokens?: number`}),` — số lượng token ghi vào bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào (biến thể `,c.jsx(t.code,{children:`input_tokens`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra (biến thể `,c.jsx(t.code,{children:`output_tokens`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — mã định danh phiên trong sự kiện `,c.jsx(t.code,{children:`session.start`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedModel?: string`}),` — mã định danh mô hình được chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — nội dung phản hồi đầy đủ trong sự kiện `,c.jsx(t.code,{children:`assistant.message`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deltaContent?: string`}),` — đoạn văn bản tăng dần trong sự kiện `,c.jsx(t.code,{children:`assistant.message_delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi trong sự kiện `,c.jsx(t.code,{children:`session.error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`summary?: string`}),` — văn bản tóm tắt trong sự kiện `,c.jsx(t.code,{children:`session.task_complete`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — mã định danh duy nhất của sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'session.start'`}),`, `,c.jsx(t.code,{children:`'assistant.message'`}),`, `,c.jsx(t.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(t.code,{children:`'session.task_complete'`}),`, `,c.jsx(t.code,{children:`'session.shutdown'`}),`, `,c.jsx(t.code,{children:`'session.error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: string`}),` — dấu thời gian ISO-8601.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: AiCopilotCliEventData`}),` — dữ liệu riêng của từng sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number`}),` — mã thoát tiến trình trong sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCopilotCliUsage`}),` — số liệu sử dụng token trong sự kiện `,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),` hoặc `,c.jsx(t.code,{children:`session.shutdown`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};