import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiStreamWriter - Trình ghi luồng AI SDK v4`}),`
`,c.jsx(t.h1,{id:`lớp-aistreamwriter`,children:`Lớp AiStreamWriter`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiStreamWriter`}),` là trình ghi có trạng thái bọc quanh `,c.jsx(t.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),` của Web Streams theo giao thức luồng `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Lớp tự động quản lý vòng đời chuyển đổi khối (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`text-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`error`}),` và `,c.jsx(t.code,{children:`finish`}),`), hoàn tất lũy đẳng và bảo vệ an toàn khi luồng đã đóng cho các nhà cung cấp như `,c.jsx(t.code,{children:`AiEndpoint`}),` và `,c.jsx(t.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi khối tự động`}),` — mở lười các khối `,c.jsx(t.code,{children:`reasoning`}),` và `,c.jsx(t.code,{children:`text`}),` ngay khi nhận đoạn dữ liệu không rỗng đầu tiên và tự động đóng khối đối diện đang mở khi chuyển đổi giữa suy luận và văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc đoạn rỗng`}),` — bỏ qua chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` mà không mở hoặc đóng khối, đồng thời giữ nguyên các token khoảng trắng có ý nghĩa (`,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'\\n'`}),`, `,c.jsx(t.code,{children:`'\\t'`}),`) và chuỗi như `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoàn tất lũy đẳng & đóng luồng an toàn`}),` — phát sự kiện kết thúc `,c.jsx(t.code,{children:`finish`}),` tối đa một lần, cho phép lời gọi `,c.jsx(t.code,{children:`finish(..., true)`}),` tiếp theo đóng luồng mà không lặp lại `,c.jsx(t.code,{children:`finish`}),`, và bỏ qua an toàn mọi thao tác ghi sau khi luồng đã đóng, lỗi hoặc được đánh dấu đóng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ hủy từ phía người tiêu thụ`}),` — cung cấp `,c.jsx(t.code,{children:`markClosed()`}),` cho callback `,c.jsx(t.code,{children:`cancel()`}),` của `,c.jsx(t.code,{children:`ReadableStream`}),`, biến các lệnh ghi tiếp theo từ nguồn phát thành no-op an toàn không phát sinh ngoại lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gọi nối tiếp & cách ly SSR`}),` — mọi phương thức thay đổi trạng thái đều trả về `,c.jsx(t.code,{children:`this`}),`, và toàn bộ trạng thái được cô lập theo từng thực thể, không có biến toàn cục hay phụ thuộc DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — bộ điều khiển Web Streams nhận các phần tử luồng Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string = 'text-0'`}),` — mã định danh gắn vào các sự kiện `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),` và `,c.jsx(t.code,{children:`text-end`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — mã định danh gắn vào các sự kiện `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),` và `,c.jsx(t.code,{children:`reasoning-end`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isClosed(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu bộ điều khiển luồng đã đóng, đã báo lỗi hoặc đã được đánh dấu đóng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFinished(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu sự kiện kết thúc `,c.jsx(t.code,{children:`finish`}),` đã được phát.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu ít nhất một đoạn văn bản không rỗng đã được phát.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ghi-các-phần-tử-luồng`,children:`Ghi các phần tử luồng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start(): this`}),` — Phát sự kiện khởi đầu `,c.jsx(t.code,{children:`{ type: 'stream-start', warnings: [] }`}),` khi luồng còn mở.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata(modelId: string, id?: string): this`}),` — Phát sự kiện `,c.jsx(t.code,{children:`response-metadata`}),` với `,c.jsx(t.code,{children:`modelId`}),`, `,c.jsx(t.code,{children:`timestamp: new Date()`}),` hiện tại và `,c.jsx(t.code,{children:`id`}),` tùy chọn không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning(delta: string): this`}),` — Bỏ qua đoạn rỗng; ngược lại đóng khối văn bản đang mở (nếu có), phát lười `,c.jsx(t.code,{children:`reasoning-start`}),` và đưa `,c.jsx(t.code,{children:`reasoning-delta`}),` vào hàng đợi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text(delta: string): this`}),` — Bỏ qua đoạn rỗng; ngược lại đóng khối suy luận đang mở (nếu có), phát lười `,c.jsx(t.code,{children:`text-start`}),`, đánh dấu `,c.jsx(t.code,{children:`hasEmittedText()`}),` và đưa `,c.jsx(t.code,{children:`text-delta`}),` vào hàng đợi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeBlocks(): this`}),` — Đóng mọi khối suy luận hoặc văn bản đang mở (`,c.jsx(t.code,{children:`reasoning-end`}),` / `,c.jsx(t.code,{children:`text-end`}),`) mà không đóng bộ điều khiển luồng (an toàn bỏ qua nếu luồng đã đóng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Phát sự kiện `,c.jsx(t.code,{children:`{ type: 'error', error }`}),`; khi `,c.jsx(t.code,{children:`closeStream`}),` là `,c.jsx(t.code,{children:`true`}),` (mặc định `,c.jsx(t.code,{children:`false`}),`), đóng các khối đang mở trước rồi đóng bộ điều khiển luồng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hoàn-tất-và-đóng-luồng`,children:`Hoàn tất và đóng luồng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Đóng các khối đang mở và phát sự kiện kết thúc `,c.jsx(t.code,{children:`finish`}),` một lần duy nhất (mặc định `,c.jsx(t.code,{children:`{ unified: 'stop', raw: undefined }`}),` và `,c.jsx(t.code,{children:`toAiUsage()`}),`). Khi `,c.jsx(t.code,{children:`closeStream`}),` là `,c.jsx(t.code,{children:`true`}),` (mặc định `,c.jsx(t.code,{children:`false`}),`), cũng đóng bộ điều khiển luồng ngay cả khi `,c.jsx(t.code,{children:`finish`}),` đã được phát trước đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`close(): this`}),` — Đóng `,c.jsx(t.code,{children:`controller`}),` một lần duy nhất và đánh dấu trình ghi đã đóng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fail(error: unknown): this`}),` — Kết thúc `,c.jsx(t.code,{children:`controller`}),` với lỗi thông qua `,c.jsx(t.code,{children:`controller.error(error)`}),` một lần duy nhất và đánh dấu trình ghi đã đóng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`markClosed(): this`}),` — Đánh dấu trình ghi đã đóng mà không gọi `,c.jsx(t.code,{children:`controller.close()`}),` (dùng trong callback `,c.jsx(t.code,{children:`cancel()`}),` của `,c.jsx(t.code,{children:`ReadableStream`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

let writer: AiStreamWriter | undefined

const stream = new ReadableStream<AiCliStreamPart>({
  start: (controller) => {
    writer = new AiStreamWriter(controller)

    writer
      .start()
      .metadata('gpt-4o', 'session-42')
      .reasoning('Đang phân tích yêu cầu...')
      .text('Xin chào, ')
      .text('thế giới!')
      .finish(
        { unified: 'stop', raw: 'stop' },
        toAiUsage({ inputTotal: 12, outputTotal: 8 }),
        true
      )
  },
  cancel: () => {
    writer?.markClosed()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Hợp kiểu các đối tượng phần tử luồng Vercel AI SDK v4 trả về bởi `,c.jsx(t.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`reasoning-end`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),` và các phần tử liên quan).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Bộ đếm token đầu vào đã chuẩn hóa (tạo qua `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Bộ đếm token đầu ra đã chuẩn hóa (tạo qua `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};