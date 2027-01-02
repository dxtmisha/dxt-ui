import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliParser - Trình phân tích đầu ra CLI cơ sở trừu tượng`}),`
`,c.jsx(t.h1,{id:`lớp-aicliparser`,children:`Lớp AiCliParser`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliParser`}),` là `,c.jsx(t.strong,{children:`trình phân tích cơ sở trừu tượng`}),` chuyển đổi đầu ra JSON và NDJSON thô từ các nhà cung cấp CLI thành các cấu trúc chuẩn Vercel AI SDK v4 (`,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, `,c.jsx(t.code,{children:`AiCliStreamAction`}),` và `,c.jsx(t.code,{children:`AiCliUsage`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp đồng phân tích thống nhất`}),` — yêu cầu lớp con triển khai `,c.jsx(t.code,{children:`parseStreamLine()`}),` cho từng dòng NDJSON phát luồng và `,c.jsx(t.code,{children:`toGenerateResult()`}),` cho đầu ra `,c.jsx(t.code,{children:`stdout`}),` không phát luồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình dựng kết quả chuẩn hóa`}),` — cung cấp các phương thức công khai (`,c.jsx(t.code,{children:`createGenerateResult()`}),`, `,c.jsx(t.code,{children:`toEmptyUsage()`}),`) và phương thức bảo vệ (`,c.jsx(t.code,{children:`toTextGenerateResult()`}),`, `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),`) đảm bảo đúng cấu trúc `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích và tổng hợp NDJSON dùng chung`}),` — `,c.jsx(t.code,{children:`parseJsonEvent()`}),` giải mã an toàn dòng sự kiện JSON với kiểm tra thuộc tính phân biệt riêng, còn `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),` tổng hợp luồng NDJSON thành một kết quả duy nhất có hỗ trợ `,c.jsx(t.code,{children:`result.response`}),` dự phòng và văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc số an toàn`}),` — `,c.jsx(t.code,{children:`toFiniteNumber()`}),` giữ nguyên giá trị `,c.jsx(t.code,{children:`0`}),` hợp lệ đồng thời loại bỏ `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),` và kiểu không phải số.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — `,c.jsx(t.code,{children:`reportStatusError()`}),` ghi nhận lỗi trạng thái qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: descriptor.providerId`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) trước khi ném ngoại lệ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu nhà cung cấp CLI dùng cho thông báo lỗi và nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` chuẩn hóa với mã hội thoại, trạng thái kết thúc thô và thống kê token tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — `,c.jsx(t.em,{children:`(Trừu tượng)`}),` Phân tích một dòng NDJSON đã cắt khoảng trắng thành `,c.jsx(t.code,{children:`AiCliStreamAction`}),` chuẩn hóa, hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` để xử lý như văn bản thuần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Trả về đối tượng thống kê token Vercel AI SDK v4 rỗng mới thông qua `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — `,c.jsx(t.em,{children:`(Trừu tượng)`}),` Phân tích `,c.jsx(t.code,{children:`stdout`}),` thô từ lần chạy không phát luồng thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ`,children:`Phương thức bảo vệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseJsonEvent<TEvent>(rawLine: string, discriminatorKey?: string): TEvent | undefined`}),` — Phân tích một dòng NDJSON thành đối tượng JSON có kiểu với trường phân biệt chuỗi riêng (mặc định `,c.jsx(t.code,{children:`'type'`}),`), hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` cho văn bản thuần hay dữ liệu không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportStatusError(message: string, details?: unknown): never`}),` — Ghi nhận lỗi trạng thái CLI qua `,c.jsx(t.code,{children:`ErrorCenter`}),` dưới nhóm `,c.jsx(t.code,{children:`descriptor.providerId`}),` rồi ném `,c.jsx(t.code,{children:`Error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toFiniteNumber(value?: unknown): number | undefined`}),` — Trả về giá trị số hữu hạn (giữ nguyên `,c.jsx(t.code,{children:`0`}),`), ngược lại trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNdjsonGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Tổng hợp luồng NDJSON từ `,c.jsx(t.code,{children:`stdout`}),` thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` bằng `,c.jsx(t.code,{children:`parseStreamLine()`}),`, hỗ trợ `,c.jsx(t.code,{children:`result.response`}),` dự phòng và văn bản thuần khi không có sự kiện được nhận dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toTextGenerateResult(text: string, displayModelId: string): AiCliGenerateResult`}),` — Chuyển đổi đầu ra văn bản thuần CLI thành `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kế-thừa-aicliparser`,children:`Kế thừa AiCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliParser, type AiCliGenerateResult, type AiCliStreamAction } from '@dxtmisha/ai'

type CustomCliEvent = {
  type: string
  delta?: string
  sessionId?: string
}

class CustomCliParser extends AiCliParser {
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const event = this.parseJsonEvent<CustomCliEvent>(rawLine)

    if (!event) {
      return undefined
    }

    if (event.type === 'init' && event.sessionId) {
      return { type: 'metadata', id: event.sessionId }
    }

    if (event.type === 'delta' && typeof event.delta === 'string') {
      return { type: 'text-delta', delta: event.delta }
    }

    return { type: 'ignore' }
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toNdjsonGenerateResult(stdoutText, displayModelId)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclistreamaction`,children:`AiCliStreamAction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'ignore' }`}),` — sự kiện giao thức được nhận dạng nhưng không phát dữ liệu ra luồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'metadata', id: string }`}),` — sự kiện siêu dữ liệu phản hồi kèm mã phiên hoặc hội thoại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'text-delta', delta: string }`}),` — mảnh văn bản tăng dần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'result', response?: string, finishStatus?: string, usage?: AiCliUsage, errorMessage?: string, errorDetails?: unknown }`}),` — sự kiện kết quả cuối cùng hoặc lỗi.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};