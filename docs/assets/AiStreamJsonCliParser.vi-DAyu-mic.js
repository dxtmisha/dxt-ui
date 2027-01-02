import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiStreamJsonCliParser - Trình phân tích Stream-JSON CLI trừu tượng`}),`
`,c.jsx(t.h1,{id:`lớp-aistreamjsoncliparser`,children:`Lớp AiStreamJsonCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` là `,c.jsx(t.strong,{children:`trình phân tích cơ sở trừu tượng`}),` kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),` dành cho các CLI tương thích Claude phát đầu ra `,c.jsx(t.code,{children:`--output-format json`}),` và `,c.jsx(t.code,{children:`--output-format stream-json`}),` (như `,c.jsx(t.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(t.code,{children:`AiCursorCliParser`}),` và `,c.jsx(t.code,{children:`AiQwenCliParser`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích giao thức tương thích Claude thống nhất`}),` — chuẩn hóa siêu dữ liệu phiên `,c.jsx(t.code,{children:`system/init`}),`, mảnh văn bản `,c.jsx(t.code,{children:`stream_event`}),` kiểu Anthropic và gói kết quả cuối `,c.jsx(t.code,{children:`result`}),` sang cấu trúc Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyên biệt hóa lớp con bằng generic`}),` — tham số hóa bằng `,c.jsx(t.code,{children:`<TEvent, TPayload, TUsage>`}),` (tương thích `,c.jsx(t.code,{children:`type?: string`}),` tùy chọn) giúp các trình phân tích nhà cung cấp giữ nguyên kiểu sự kiện, tải trọng và thống kê token chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các hook mở rộng linh hoạt`}),` — cung cấp `,c.jsx(t.code,{children:`parseExtraStreamEvent()`}),` cho sự kiện luồng riêng của nhà cung cấp (ví dụ tin nhắn `,c.jsx(t.code,{children:`assistant`}),` của Cursor) và `,c.jsx(t.code,{children:`resolveResultEnvelope()`}),` cho cấu trúc JSON tùy chỉnh (ví dụ mảng sự kiện của Qwen).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa gói kết quả và token an toàn`}),` — kiểm tra thuộc tính riêng qua `,c.jsx(t.code,{children:`hasKey`}),`, bảo toàn văn bản thuần và JSON người dùng không phải gói kết quả, chuẩn hóa chuỗi `,c.jsx(t.code,{children:`subtype`}),` rỗng và tính tổng token đầu vào (không cache, đọc cache, ghi cache) đồng thời giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi trạng thái tập trung`}),` — định dạng thông báo lỗi qua `,c.jsx(t.code,{children:`toResultErrorMessage()`}),` và định tuyến lỗi thực thi JSON qua `,c.jsx(t.code,{children:`ErrorCenter`}),`, đồng thời giữ lại phản hồi từng phần không rỗng khi `,c.jsx(t.code,{children:`is_error: false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Kế thừa từ `,c.jsx(t.code,{children:`AiCliParser`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteStreamJsonCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu nhà cung cấp CLI dùng cho thông báo lỗi và nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): TEvent | undefined`}),` — Phân tích một dòng NDJSON từ `,c.jsx(t.code,{children:`--output-format stream-json`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hoặc đối tượng thiếu trường phân biệt chuỗi riêng `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Chuyển đổi một dòng NDJSON thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),` chuẩn hóa (`,c.jsx(t.code,{children:`metadata`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`result`}),` hoặc `,c.jsx(t.code,{children:`ignore`}),`), hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` để xử lý như văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Phân tích `,c.jsx(t.code,{children:`stdout`}),` thô từ `,c.jsx(t.code,{children:`--output-format json`}),` thành `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),`, dự phòng về văn bản thuần nếu không tìm thấy gói kết quả hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<TUsage> | null): AiCliUsage`}),` — Chuyển đổi bộ đếm token CLI tương thích Claude sang `,c.jsx(t.code,{children:`AiCliUsage`}),` chuẩn Vercel AI SDK v4, giữ nguyên `,c.jsx(t.code,{children:`0`}),` và loại bỏ giá trị không hữu hạn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ`,children:`Phương thức bảo vệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResultEnvelope(value: unknown): value is TPayload`}),` — Kiểm tra giá trị JSON đã phân tích có phải đối tượng không phải mảng sở hữu `,c.jsx(t.code,{children:`type === 'result'`}),` và ít nhất một khóa gói kết quả riêng (`,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`subtype`}),`, `,c.jsx(t.code,{children:`is_error`}),`, `,c.jsx(t.code,{children:`session_id`}),` hoặc `,c.jsx(t.code,{children:`usage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined`}),` — Hook tùy chọn cho phép lớp con xử lý các loại sự kiện luồng riêng của nhà cung cấp trước nhánh `,c.jsx(t.code,{children:`result`}),` và `,c.jsx(t.code,{children:`ignore`}),` mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveResultEnvelope(value: unknown): TPayload | undefined`}),` — Trích xuất gói kết quả từ JSON `,c.jsx(t.code,{children:`stdout`}),` đã phân tích; có thể ghi đè khi CLI bọc kết quả trong một mảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJsonGenerateResult(payload: TPayload, displayModelId: string): AiCliGenerateResult`}),` — Chuyển đổi gói kết quả JSON hợp lệ thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, báo cáo lỗi kết thúc qua `,c.jsx(t.code,{children:`ErrorCenter`}),` trước khi ném ngoại lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toResultErrorMessage(isError: boolean, subtype?: string, responseText?: string): string | undefined`}),` — Tạo thông báo lỗi khi `,c.jsx(t.code,{children:`is_error`}),` là `,c.jsx(t.code,{children:`true`}),` hoặc trạng thái khác `,c.jsx(t.code,{children:`'success'`}),` có văn bản rỗng, ngược lại trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kế-thừa-aistreamjsoncliparser`,children:`Kế thừa AiStreamJsonCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AiStreamJsonCliParser,
  type AiCliDescriptor,
  type AiCliStreamAction,
  type AiStreamJsonCliResultPayload,
  type AiStreamJsonCliStreamEvent,
  type AiStreamJsonCliUsage
} from '@dxtmisha/ai'

const CUSTOM_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'custom-stream-cli',
  displayName: 'Custom Stream CLI',
  optionsKey: 'customStreamCli',
  defaultCommand: 'custom-cli'
}

type CustomStreamEvent = AiStreamJsonCliStreamEvent & {
  text?: string
}

class CustomStreamJsonCliParser extends AiStreamJsonCliParser<
  CustomStreamEvent,
  AiStreamJsonCliResultPayload,
  AiStreamJsonCliUsage
> {
  constructor() {
    super(CUSTOM_DESCRIPTOR)
  }

  protected override parseExtraStreamEvent(event: CustomStreamEvent): AiCliStreamAction | undefined {
    if (event.type === 'assistant' && typeof event.text === 'string' && event.text.length > 0) {
      return { type: 'text-delta', delta: event.text }
    }

    return undefined
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliusage`,children:`AiStreamJsonCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — số lượng token đầu vào không cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — số lượng token đầu vào đọc từ cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — số lượng token đầu vào ghi vào cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — số lượng token đầu ra.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliresultpayload`,children:`AiStreamJsonCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — loại sự kiện (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — loại phụ kết quả (ví dụ `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — cờ báo lỗi từ CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — văn bản phản hồi cuối cùng hoặc chi tiết lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — mã định danh phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiStreamJsonCliUsage`}),` — thống kê sử dụng token.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsonclistreamevent`,children:`AiStreamJsonCliStreamEvent`}),`
`,c.jsxs(t.p,{children:[`Kế thừa `,c.jsx(t.code,{children:`AiStreamJsonCliResultPayload`}),` và bổ sung:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — trường phân biệt loại sự kiện luồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: { type?: string; delta?: { type?: string; text?: string } }`}),` — sự kiện mảnh luồng lồng nhau kiểu Anthropic.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};