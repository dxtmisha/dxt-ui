import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiAntigravityCliParser - Trình phân tích đầu ra Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiantigravitycliparser`,children:`Lớp AiAntigravityCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiAntigravityCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiCliParser`}),` để phân tích gói kết quả JSON (`,c.jsx(n.code,{children:`agy --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(n.code,{children:`agy --output-format stream-json`}),`) và thống kê token của Antigravity thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — kiểm tra thuộc tính riêng và kiểu giá trị (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`conversation_id`}),`, `,c.jsx(n.code,{children:`usage`}),`) để tách bạch gói kết quả CLI với văn bản thuần, mảng JSON hoặc JSON tùy ý của người dùng mà không làm mất nội dung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa sự kiện NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(n.code,{children:`init`}),` (với `,c.jsx(n.code,{children:`conversation_id`}),` không rỗng), `,c.jsx(n.code,{children:`step_update`}),` (`,c.jsx(n.code,{children:`agent_response`}),`) và `,c.jsx(n.code,{children:`result`}),` sang `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` chuyển đổi `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`thinking_tokens`}),` và `,c.jsx(n.code,{children:`cache_read_tokens`}),` sang `,c.jsx(n.code,{children:`AiCliUsage`}),` (tách `,c.jsx(n.code,{children:`text`}),` và `,c.jsx(n.code,{children:`reasoning`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo trạng thái khác `,c.jsx(n.code,{children:`SUCCESS`}),` kèm phản hồi rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(n.code,{children:`event`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô sang đối tượng `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

const parser = new AiAntigravityCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    conversation_id: 'conv-1',
    status: 'SUCCESS',
    response: 'Hoàn tất.',
    usage: { input_tokens: 20, output_tokens: 5, thinking_tokens: 2 }
  }),
  'gemini-4-hydrogen'
)

const action = parser.parseStreamLine('{"event":"init","conversation_id":"conv-1"}')
// { type: 'metadata', id: 'conv-1' }
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thinking_tokens?: number`}),` — số lượng token suy luận.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_tokens?: number`}),` — số lượng token đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — tổng số token.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — mã định danh hội thoại của phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — trạng thái thực thi CLI (ví dụ `,c.jsx(n.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — văn bản phản hồi được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiAntigravityCliUsage`}),` — số liệu sử dụng token thô của CLI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'step_update'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — mã định danh hội thoại của phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — dữ liệu cập nhật từng bước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: AiAntigravityCliResultPayload`}),` — dữ liệu kết quả cuối cùng.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};