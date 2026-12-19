import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiGeminiCliParser - Trình phân tích đầu ra Gemini CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aigeminicliparser`,children:`Lớp AiGeminiCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiCliParser`}),` để phân tích gói kết quả JSON (`,c.jsx(n.code,{children:`gemini --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(n.code,{children:`gemini --output-format stream-json`}),`) và thống kê token của Gemini CLI thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân biệt gói kết quả CLI và JSON người dùng`}),` — kiểm tra thuộc tính riêng và kiểu giá trị (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`stats`}),`) để tách bạch gói kết quả Gemini CLI với văn bản thuần, mảng JSON hoặc JSON tùy ý của người dùng mà không làm mất nội dung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa sự kiện NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` ánh xạ `,c.jsx(n.code,{children:`init`}),` (`,c.jsx(n.code,{children:`session_id`}),` / `,c.jsx(n.code,{children:`sessionId`}),`), mảnh nội dung trợ lý `,c.jsx(n.code,{children:`message`}),`, sự kiện `,c.jsx(n.code,{children:`error`}),` (bỏ qua `,c.jsx(n.code,{children:`severity: 'warning'`}),`) và `,c.jsx(n.code,{children:`result`}),` sang `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa thống kê token đa định dạng`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` hỗ trợ các trường phẳng trong `,c.jsx(n.code,{children:`stats`}),` (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`cached`}),`), `,c.jsx(n.code,{children:`stats.tokens`}),` (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`candidates`}),`, `,c.jsx(n.code,{children:`cached`}),`, `,c.jsx(n.code,{children:`thoughts`}),`) và tự động tổng hợp từ `,c.jsx(n.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo gói lỗi JSON qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`) và ném `,c.jsx(n.code,{children:`Error`}),` đã định dạng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(n.code,{children:`type`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` thô thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không phải gói kết quả Gemini CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Chuyển đổi thống kê thô của Gemini CLI sang đối tượng `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa (`,c.jsx(n.code,{children:`inputTokens`}),` và `,c.jsx(n.code,{children:`outputTokens`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt?: number`}),` — số lượng token đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`candidates?: number`}),` — số lượng token đầu ra được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — tổng số token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — số lượng token đầu vào từ bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thoughts?: number`}),` — số lượng token suy luận.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — tổng số token đầu vào trong sự kiện `,c.jsx(n.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — tổng số token đầu ra trong sự kiện `,c.jsx(n.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — tổng số token trong sự kiện `,c.jsx(n.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — token đầu vào từ bộ nhớ đệm trong sự kiện `,c.jsx(n.code,{children:`result`}),` của stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — bộ đếm token tổng hợp trong đầu ra JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — thống kê token theo từng mô hình trong đầu ra JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`duration_ms?: number`}),` — thời lượng thực thi tính bằng mili-giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`latencyMs?: number`}),` — độ trễ API tính bằng mili-giây.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — văn bản phản hồi được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — thống kê sử dụng token và độ trễ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — chi tiết lỗi khi thực thi thất bại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'message'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'tool_result'`}),`, `,c.jsx(n.code,{children:`'error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên (biến thể `,c.jsx(n.code,{children:`session_id`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — mã định danh phiên (biến thể `,c.jsx(n.code,{children:`sessionId`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — mã định danh mô hình đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — vai trò tác giả tin nhắn (`,c.jsx(n.code,{children:`'assistant'`}),` hoặc `,c.jsx(n.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — nội dung văn bản hoặc mảnh tăng dần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: boolean`}),` — cho biết `,c.jsx(n.code,{children:`content`}),` có phải là mảnh tăng dần hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — trạng thái kết thúc (`,c.jsx(n.code,{children:`'success'`}),` hoặc `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — văn bản phản hồi cuối tùy chọn trong sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — thống kê token và độ trễ trong sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — dữ liệu lỗi trong sự kiện `,c.jsx(n.code,{children:`result`}),` hoặc `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — thông báo lỗi hoặc cảnh báo trong sự kiện `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`severity?: string`}),` — mức độ nghiêm trọng trong sự kiện `,c.jsx(n.code,{children:`error`}),` (`,c.jsx(n.code,{children:`'warning'`}),` hoặc `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};