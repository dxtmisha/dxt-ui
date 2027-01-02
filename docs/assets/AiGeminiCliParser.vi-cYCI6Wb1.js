import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiGeminiCliParser - Trình phân tích đầu ra Gemini CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aigeminicliparser`,children:`Lớp AiGeminiCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` kế thừa `,c.jsx(t.code,{children:`AiCliParser`}),` để phân tích gói kết quả JSON (`,c.jsx(t.code,{children:`gemini --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(t.code,{children:`gemini --output-format stream-json`}),`) và thống kê token của Gemini CLI thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — kiểm tra thuộc tính riêng và kiểu giá trị (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`stats`}),`) để tách bạch gói kết quả Gemini CLI với văn bản thuần, mảng JSON hoặc JSON tùy ý của người dùng mà không làm mất nội dung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa sự kiện NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(t.code,{children:`init`}),` (`,c.jsx(t.code,{children:`session_id`}),` / `,c.jsx(t.code,{children:`sessionId`}),`), mảnh nội dung trợ lý `,c.jsx(t.code,{children:`message`}),`, sự kiện `,c.jsx(t.code,{children:`error`}),` (bỏ qua `,c.jsx(t.code,{children:`severity: 'warning'`}),`) và `,c.jsx(t.code,{children:`result`}),` sang `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa thống kê token đa định dạng`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` hỗ trợ các trường phẳng trong `,c.jsx(t.code,{children:`stats`}),` (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`cached`}),`), `,c.jsx(t.code,{children:`stats.tokens`}),` (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`candidates`}),`, `,c.jsx(t.code,{children:`cached`}),`, `,c.jsx(t.code,{children:`thoughts`}),`) và tự động tổng hợp từ `,c.jsx(t.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo gói lỗi JSON qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) và ném `,c.jsx(t.code,{children:`Error`}),` đã định dạng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(t.code,{children:`type`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` thô thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả Gemini CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Chuyển đổi thống kê thô của Gemini CLI sang đối tượng `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn hóa (`,c.jsx(t.code,{children:`inputTokens`}),` và `,c.jsx(t.code,{children:`outputTokens`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

const parser = new AiGeminiCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    session_id: 'session-1',
    response: 'Hoàn tất.',
    stats: {
      models: {
        'gemini-2.5-pro': {
          tokens: { prompt: 100, candidates: 40, cached: 20, thoughts: 10 }
        }
      }
    }
  }),
  'gemini-2.5-pro'
)

const action = parser.parseStreamLine('{"type":"init","session_id":"session-1"}')
// { type: 'metadata', id: 'session-1' }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt?: number`}),` — số lượng token đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`candidates?: number`}),` — số lượng token đầu ra được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — tổng số token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — số lượng token đầu vào từ bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thoughts?: number`}),` — số lượng token suy luận.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — tổng số token đầu vào trong sự kiện `,c.jsx(t.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — tổng số token đầu ra trong sự kiện `,c.jsx(t.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — tổng số token trong sự kiện `,c.jsx(t.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — token đầu vào từ bộ nhớ đệm trong sự kiện `,c.jsx(t.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — bộ đếm token tổng hợp trong đầu ra JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — thống kê token theo từng mô hình trong đầu ra JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`duration_ms?: number`}),` — thời lượng thực thi tính bằng mili-giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`latencyMs?: number`}),` — độ trễ API tính bằng mili-giây.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — văn bản phản hồi được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — thống kê sử dụng token và độ trễ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — chi tiết lỗi khi thực thi thất bại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'message'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'tool_result'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — mã định danh phiên (biến thể `,c.jsx(t.code,{children:`session_id`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — mã định danh phiên (biến thể `,c.jsx(t.code,{children:`sessionId`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — mã định danh mô hình đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role?: string`}),` — vai trò tác giả tin nhắn (`,c.jsx(t.code,{children:`'assistant'`}),` hoặc `,c.jsx(t.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — nội dung văn bản hoặc mảnh tăng dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delta?: boolean`}),` — cho biết `,c.jsx(t.code,{children:`content`}),` có phải là mảnh tăng dần hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — trạng thái kết thúc (`,c.jsx(t.code,{children:`'success'`}),` hoặc `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — văn bản phản hồi cuối tùy chọn trong sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — thống kê token và độ trễ trong sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — dữ liệu lỗi trong sự kiện `,c.jsx(t.code,{children:`result`}),` hoặc `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo lỗi hoặc cảnh báo trong sự kiện `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`severity?: string`}),` — mức độ nghiêm trọng trong sự kiện `,c.jsx(t.code,{children:`error`}),` (`,c.jsx(t.code,{children:`'warning'`}),` hoặc `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};