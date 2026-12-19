import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiStreamWriter - Trình ghi luồng AI SDK v4`}),`
`,c.jsx(n.h1,{id:`lớp-aistreamwriter`,children:`Lớp AiStreamWriter`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiStreamWriter`}),` là trình ghi có trạng thái bọc quanh `,c.jsx(n.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),` của Web Streams theo giao thức luồng `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Lớp tự động quản lý vòng đời chuyển đổi khối (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`text-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`error`}),` và `,c.jsx(n.code,{children:`finish`}),`), hoàn tất lũy đẳng và bảo vệ an toàn khi luồng đã đóng cho các nhà cung cấp như `,c.jsx(n.code,{children:`AiEndpoint`}),` và `,c.jsx(n.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi khối tự động`}),` — mở lười các khối `,c.jsx(n.code,{children:`reasoning`}),` và `,c.jsx(n.code,{children:`text`}),` ngay khi nhận đoạn dữ liệu không rỗng đầu tiên và tự động đóng khối đối diện đang mở khi chuyển đổi giữa suy luận và văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc đoạn rỗng`}),` — bỏ qua chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` mà không mở hoặc đóng khối, đồng thời giữ nguyên các token khoảng trắng có ý nghĩa (`,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'\\n'`}),`, `,c.jsx(n.code,{children:`'\\t'`}),`) và chuỗi như `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoàn tất lũy đẳng & đóng luồng an toàn`}),` — phát sự kiện kết thúc `,c.jsx(n.code,{children:`finish`}),` tối đa một lần, cho phép lời gọi `,c.jsx(n.code,{children:`finish(..., true)`}),` tiếp theo đóng luồng mà không lặp lại `,c.jsx(n.code,{children:`finish`}),`, và bỏ qua an toàn mọi thao tác ghi sau khi luồng đã đóng, lỗi hoặc được đánh dấu đóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ hủy từ phía người tiêu thụ`}),` — cung cấp `,c.jsx(n.code,{children:`markClosed()`}),` cho callback `,c.jsx(n.code,{children:`cancel()`}),` của `,c.jsx(n.code,{children:`ReadableStream`}),`, biến các lệnh ghi tiếp theo từ nguồn phát thành no-op an toàn không phát sinh ngoại lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gọi nối tiếp & cách ly SSR`}),` — mọi phương thức thay đổi trạng thái đều trả về `,c.jsx(n.code,{children:`this`}),`, và toàn bộ trạng thái được cô lập theo từng thực thể, không có biến toàn cục hay phụ thuộc DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — bộ điều khiển Web Streams nhận các phần tử luồng Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string = 'text-0'`}),` — mã định danh gắn vào các sự kiện `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),` và `,c.jsx(n.code,{children:`text-end`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — mã định danh gắn vào các sự kiện `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),` và `,c.jsx(n.code,{children:`reasoning-end`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isClosed(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu bộ điều khiển luồng đã đóng, đã báo lỗi hoặc đã được đánh dấu đóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFinished(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu sự kiện kết thúc `,c.jsx(n.code,{children:`finish`}),` đã được phát.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu ít nhất một đoạn văn bản không rỗng đã được phát.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ghi-các-phần-tử-luồng`,children:`Ghi các phần tử luồng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Phát sự kiện khởi đầu `,c.jsx(n.code,{children:`{ type: 'stream-start', warnings: [] }`}),` khi luồng còn mở.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata(modelId: string, id?: string): this`}),` — Phát sự kiện `,c.jsx(n.code,{children:`response-metadata`}),` với `,c.jsx(n.code,{children:`modelId`}),`, `,c.jsx(n.code,{children:`timestamp: new Date()`}),` hiện tại và `,c.jsx(n.code,{children:`id`}),` tùy chọn không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning(delta: string): this`}),` — Bỏ qua đoạn rỗng; ngược lại đóng khối văn bản đang mở (nếu có), phát lười `,c.jsx(n.code,{children:`reasoning-start`}),` và đưa `,c.jsx(n.code,{children:`reasoning-delta`}),` vào hàng đợi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text(delta: string): this`}),` — Bỏ qua đoạn rỗng; ngược lại đóng khối suy luận đang mở (nếu có), phát lười `,c.jsx(n.code,{children:`text-start`}),`, đánh dấu `,c.jsx(n.code,{children:`hasEmittedText()`}),` và đưa `,c.jsx(n.code,{children:`text-delta`}),` vào hàng đợi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeBlocks(): this`}),` — Đóng mọi khối suy luận hoặc văn bản đang mở (`,c.jsx(n.code,{children:`reasoning-end`}),` / `,c.jsx(n.code,{children:`text-end`}),`) mà không đóng bộ điều khiển luồng (an toàn bỏ qua nếu luồng đã đóng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Phát sự kiện `,c.jsx(n.code,{children:`{ type: 'error', error }`}),`; khi `,c.jsx(n.code,{children:`closeStream`}),` là `,c.jsx(n.code,{children:`true`}),` (mặc định `,c.jsx(n.code,{children:`false`}),`), đóng các khối đang mở trước rồi đóng bộ điều khiển luồng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hoàn-tất-và-đóng-luồng`,children:`Hoàn tất và đóng luồng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Đóng các khối đang mở và phát sự kiện kết thúc `,c.jsx(n.code,{children:`finish`}),` một lần duy nhất (mặc định `,c.jsx(n.code,{children:`{ unified: 'stop', raw: undefined }`}),` và `,c.jsx(n.code,{children:`toAiUsage()`}),`). Khi `,c.jsx(n.code,{children:`closeStream`}),` là `,c.jsx(n.code,{children:`true`}),` (mặc định `,c.jsx(n.code,{children:`false`}),`), cũng đóng bộ điều khiển luồng ngay cả khi `,c.jsx(n.code,{children:`finish`}),` đã được phát trước đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`close(): this`}),` — Đóng `,c.jsx(n.code,{children:`controller`}),` một lần duy nhất và đánh dấu trình ghi đã đóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fail(error: unknown): this`}),` — Kết thúc `,c.jsx(n.code,{children:`controller`}),` với lỗi thông qua `,c.jsx(n.code,{children:`controller.error(error)`}),` một lần duy nhất và đánh dấu trình ghi đã đóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`markClosed(): this`}),` — Đánh dấu trình ghi đã đóng mà không gọi `,c.jsx(n.code,{children:`controller.close()`}),` (dùng trong callback `,c.jsx(n.code,{children:`cancel()`}),` của `,c.jsx(n.code,{children:`ReadableStream`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Hợp kiểu các đối tượng phần tử luồng Vercel AI SDK v4 trả về bởi `,c.jsx(n.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`reasoning-end`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),` và các phần tử liên quan).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Bộ đếm token đầu vào đã chuẩn hóa (tạo qua `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Bộ đếm token đầu ra đã chuẩn hóa (tạo qua `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};