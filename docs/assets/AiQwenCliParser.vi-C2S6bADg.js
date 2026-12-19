import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiQwenCliParser - Trình phân tích đầu ra Qwen Code CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiqwencliparser`,children:`Lớp AiQwenCliParser`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiQwenCliParser`}),` kế thừa `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (mở rộng từ `,c.jsx(n.code,{children:`AiCliParser`}),`) và gắn bộ mô tả `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` để phân tích gói kết quả JSON đơn hoặc mảng JSON các sự kiện (`,c.jsx(n.code,{children:`qwen --output-format json`}),`), các dòng phát luồng NDJSON (`,c.jsx(n.code,{children:`qwen --output-format stream-json --include-partial-messages`}),`) và thống kê token bộ đệm thành cấu trúc chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kế thừa Stream-JSON thống nhất`}),` — chuyên biệt hóa `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiQwenCliStreamEvent, AiQwenCliResultPayload, AiQwenCliUsage>`}),` với `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Qwen Code CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhận diện gói kết quả đơn và mảng sự kiện`}),` — ghi đè `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` để nhận diện cả gói `,c.jsx(n.code,{children:`type: 'result'`}),` độc lập lẫn duyệt ngược mảng sự kiện JSON (như `,c.jsx(n.code,{children:`[system, assistant, result]`}),`) nhằm lấy gói `,c.jsx(n.code,{children:`result`}),` mới nhất, đồng thời giữ nguyên văn bản thuần và mảng/đối tượng JSON tùy ý của người dùng làm nội dung phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích sự kiện luồng lồng nhau`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` trích xuất siêu dữ liệu `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` (khi `,c.jsx(n.code,{children:`session_id`}),` không rỗng), mảnh `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) và sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng (bao gồm kiểm tra `,c.jsx(n.code,{children:`is_error`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp token bộ đệm`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` cộng dồn `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),` và `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, bảo toàn giá trị `,c.jsx(n.code,{children:`0`}),`, hỗ trợ đầu vào `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` và bỏ qua giá trị không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — báo cáo `,c.jsx(n.code,{children:`is_error: true`}),` và các `,c.jsx(n.code,{children:`subtype`}),` khác `,c.jsx(n.code,{children:`'success'`}),` kèm nội dung rỗng qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiQwenCliStreamEvent | undefined`}),` — Phân tích một dòng NDJSON khi có trường chuỗi `,c.jsx(n.code,{children:`type`}),` sở hữu trực tiếp, trả về `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần hoặc JSON không phải sự kiện (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Ánh xạ một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` cho văn bản thuần (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token rỗng chuẩn Vercel AI SDK v4 (kế thừa từ `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(n.code,{children:`stdout`}),` thô (gói kết quả JSON đơn hoặc mảng sự kiện JSON) thành `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, giữ nguyên văn bản thuần nếu không tìm thấy gói kết quả Qwen CLI (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`, sử dụng `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` đã ghi đè).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiQwenCliUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token Qwen CLI (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) sang `,c.jsx(n.code,{children:`AiCliUsage`}),` chuẩn hóa (kế thừa từ `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiQwenCliParser } from '@dxtmisha/ai'

const parser = new AiQwenCliParser()

const result = parser.toGenerateResult(
  JSON.stringify([
    { type: 'system', subtype: 'init', session_id: 'qwen-sess-1' },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      session_id: 'qwen-sess-1',
      result: 'Hoàn tất.',
      usage: {
        input_tokens: 90,
        cache_read_input_tokens: 20,
        cache_creation_input_tokens: 5,
        output_tokens: 35
      }
    }
  ]),
  'qwen3-coder-plus'
)

const action = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-sess-1"}')
// { type: 'metadata', id: 'qwen-sess-1' }
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiqwencliusage`,children:`AiQwenCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào không lưu bộ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — số lượng token đầu vào đọc từ bộ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — số lượng token đầu vào ghi vào bộ đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwencliresultpayload`,children:`AiQwenCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — phân loại kết quả (ví dụ `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_during_execution'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — cho biết quá trình thực thi có kết thúc bằng lỗi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — văn bản phản hồi được tạo hoặc thông báo lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — số liệu sử dụng token thô.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwenclistreamevent`,children:`AiQwenCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — phân loại sự kiện (ví dụ `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — cho biết sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng có báo lỗi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — văn bản kết quả cuối cùng trong sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — số liệu token trong sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiQwenCliStreamInnerEvent`}),` — sự kiện luồng lồng nhau khi `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};