import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCopilotCliParser - Trình phân tích đầu ra GitHub Copilot CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aicopilotcliparser`,children:`Lớp AiCopilotCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCopilotCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiCliParser`}),` để phân tích luồng sự kiện NDJSON từ GitHub Copilot CLI (`,c.jsx(n.code,{children:`copilot -p ... --output-format json`}),`) và số liệu sử dụng token của Copilot thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa luồng NDJSON không trùng lặp`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(n.code,{children:`session.start`}),` (với `,c.jsx(n.code,{children:`sessionId`}),` không rỗng), các đoạn tăng dần `,c.jsx(n.code,{children:`assistant.message_delta`}),` (`,c.jsx(n.code,{children:`text-delta`}),`), văn bản dự phòng cuối cùng `,c.jsx(n.code,{children:`assistant.message`}),` (`,c.jsx(n.code,{children:`result.response`}),`), `,c.jsx(n.code,{children:`session.error`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),`, `,c.jsx(n.code,{children:`session.shutdown`}),` và `,c.jsx(n.code,{children:`result`}),` sang `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp một lượt cho tạo phản hồi`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` phân tích mỗi dòng NDJSON đúng một lần qua `,c.jsx(n.code,{children:`parseStreamEvent()`}),` và `,c.jsx(n.code,{children:`parseEventAction()`}),`, ưu tiên các đoạn `,c.jsx(n.code,{children:`assistant.message_delta`}),` không rỗng, dự phòng bằng `,c.jsx(n.code,{children:`assistant.message`}),` khi không có delta không rỗng và giữ nguyên văn bản thuần khi không có sự kiện Copilot nào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` hỗ trợ cả bộ đếm camelCase (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`cacheReadTokens`}),`, `,c.jsx(n.code,{children:`cacheWriteTokens`}),`) và snake_case (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`), giữ nguyên giá trị `,c.jsx(n.code,{children:`0`}),` và lọc các số không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — ánh xạ `,c.jsx(n.code,{children:`session.error`}),` và `,c.jsx(n.code,{children:`result.exitCode`}),` khác 0 sang chi tiết lỗi kết quả, giữ nguyên trạng thái `,c.jsx(n.code,{children:`'error'`}),` trước sự kiện `,c.jsx(n.code,{children:`session.shutdown`}),` tiếp theo và báo cáo lỗi khi phản hồi rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi riêng `,c.jsx(n.code,{children:`type`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` NDJSON thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không có sự kiện Copilot hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô của Copilot CLI sang đối tượng `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens?: number`}),` — số lượng token đầu vào (biến thể `,c.jsx(n.code,{children:`inputTokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens?: number`}),` — số lượng token đầu ra (biến thể `,c.jsx(n.code,{children:`outputTokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheReadTokens?: number`}),` — số lượng token đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheWriteTokens?: number`}),` — số lượng token ghi vào bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào (biến thể `,c.jsx(n.code,{children:`input_tokens`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra (biến thể `,c.jsx(n.code,{children:`output_tokens`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — mã định danh phiên trong sự kiện `,c.jsx(n.code,{children:`session.start`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedModel?: string`}),` — mã định danh mô hình được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — nội dung phản hồi đầy đủ trong sự kiện `,c.jsx(n.code,{children:`assistant.message`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deltaContent?: string`}),` — đoạn văn bản tăng dần trong sự kiện `,c.jsx(n.code,{children:`assistant.message_delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi trong sự kiện `,c.jsx(n.code,{children:`session.error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`summary?: string`}),` — văn bản tóm tắt trong sự kiện `,c.jsx(n.code,{children:`session.task_complete`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — mã định danh duy nhất của sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'session.start'`}),`, `,c.jsx(n.code,{children:`'assistant.message'`}),`, `,c.jsx(n.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(n.code,{children:`'session.task_complete'`}),`, `,c.jsx(n.code,{children:`'session.shutdown'`}),`, `,c.jsx(n.code,{children:`'session.error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: string`}),` — dấu thời gian ISO-8601.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: AiCopilotCliEventData`}),` — dữ liệu riêng của từng sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number`}),` — mã thoát tiến trình trong sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCopilotCliUsage`}),` — số liệu sử dụng token trong sự kiện `,c.jsx(n.code,{children:`result`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),` hoặc `,c.jsx(n.code,{children:`session.shutdown`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};