import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiAntigravityCliParser - Trình phân tích đầu ra Antigravity CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiantigravitycliparser`,children:`Lớp AiAntigravityCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiAntigravityCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiCliParser`}),` để phân tích gói kết quả JSON (`,c.jsx(t.code,{children:`agy --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(t.code,{children:`agy --output-format stream-json`}),`) và thống kê token của Antigravity thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — kiểm tra thuộc tính riêng và kiểu giá trị (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`conversation_id`}),`, `,c.jsx(t.code,{children:`usage`}),`) để tách bạch gói kết quả CLI với văn bản thuần, mảng JSON hoặc JSON tùy ý của người dùng mà không làm mất nội dung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa sự kiện NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(t.code,{children:`init`}),` (với `,c.jsx(t.code,{children:`conversation_id`}),` không rỗng), `,c.jsx(t.code,{children:`step_update`}),` (`,c.jsx(t.code,{children:`agent_response`}),`) và `,c.jsx(t.code,{children:`result`}),` sang `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa thống kê token`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` chuyển đổi `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`thinking_tokens`}),` và `,c.jsx(t.code,{children:`cache_read_tokens`}),` sang `,c.jsx(t.code,{children:`AiCliUsage`}),` (tách `,c.jsx(t.code,{children:`text`}),` và `,c.jsx(t.code,{children:`reasoning`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo trạng thái khác `,c.jsx(t.code,{children:`SUCCESS`}),` kèm phản hồi rỗng qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(t.code,{children:`event`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token thô sang đối tượng `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thinking_tokens?: number`}),` — số lượng token suy luận.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_tokens?: number`}),` — số lượng token đọc từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — tổng số token.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — mã định danh hội thoại của phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — trạng thái thực thi CLI (ví dụ `,c.jsx(t.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — văn bản phản hồi được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiAntigravityCliUsage`}),` — số liệu sử dụng token thô của CLI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'step_update'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — mã định danh hội thoại của phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — dữ liệu cập nhật từng bước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: AiAntigravityCliResultPayload`}),` — dữ liệu kết quả cuối cùng.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};