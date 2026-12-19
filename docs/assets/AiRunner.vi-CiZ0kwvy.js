import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiRunner - Bộ thực thi tạo nội dung & phát luồng`}),`
`,c.jsx(n.h1,{id:`lớp-airunner`,children:`Lớp AiRunner`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiRunner`}),` là `,c.jsx(n.strong,{children:`Bộ thực thi tạo nội dung & phát luồng cốt lõi`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Lớp điều phối khởi tạo mô hình lười (`,c.jsx(n.code,{children:`AiModel`}),`), hook tiền xử lý (như nén hình ảnh), lời gọi `,c.jsx(n.code,{children:`generateText()`}),` và `,c.jsx(n.code,{children:`streamText()`}),` của Vercel AI SDK, chuyển tiếp trực tiếp `,c.jsx(n.code,{children:`maxRetries`}),` và `,c.jsx(n.code,{children:`timeout`}),` sang SDK, liên kết `,c.jsx(n.code,{children:`AbortSignal`}),` qua `,c.jsx(n.code,{children:`linkAbortSignals`}),`, luồng thống nhất (`,c.jsx(n.code,{children:`generateStream()`}),` / `,c.jsx(n.code,{children:`generateFullStream()`}),`), thống kê tổng token và ghi nhật ký chẩn đoán (`,c.jsx(n.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đường ống thực thi thống nhất`}),` — vận hành tạo văn bản, JSON theo schema, gọi công cụ, luồng văn bản và luồng sự kiện định kiểu cho cả `,c.jsx(n.code,{children:`AiSingle`}),` và `,c.jsx(n.code,{children:`AiChat`}),` thông qua vòng đời `,c.jsx(n.code,{children:`executeStream()`}),` dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thử lại & giới hạn thời gian gốc của Vercel AI SDK`}),` — chuyển tiếp `,c.jsx(n.code,{children:`maxRetries`}),` đã chuẩn hóa và `,c.jsx(n.code,{children:`timeoutMs`}),` (dưới dạng `,c.jsx(n.code,{children:`timeout`}),`) trực tiếp vào `,c.jsx(n.code,{children:`generateText()`}),` và `,c.jsx(n.code,{children:`streamText()`}),`, giữ nguyên các ghi đè hợp lệ trong `,c.jsx(n.code,{children:`config.options`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết tín hiệu hủy & phân biệt với quá hạn`}),` — hợp nhất `,c.jsx(n.code,{children:`config.options.abortSignal`}),` và `,c.jsx(n.code,{children:`abortSignal`}),` của lời gọi bằng `,c.jsx(n.code,{children:`linkAbortSignals`}),` kèm tự động dọn listener trong `,c.jsx(n.code,{children:`finally`}),`, phân biệt rõ hủy từ người gọi (`,c.jsx(n.code,{children:`status: 'aborted'`}),`) với lỗi quá hạn thời gian hoặc lỗi nhà cung cấp (`,c.jsx(n.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập siêu dữ liệu bền vững & bản chụp phòng thủ`}),` — phân giải song song siêu dữ liệu luồng (`,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`toolCalls`}),`, `,c.jsx(n.code,{children:`toolResults`}),`, `,c.jsx(n.code,{children:`responseMessages`}),`) qua `,c.jsx(n.code,{children:`Promise.allSettled`}),`, tích lũy tổng token trong `,c.jsx(n.code,{children:`getTotalUsage()`}),` và trả về bản sao nông từ `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình client cung cấp `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, headers và tùy chọn gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: AiModel`}),` — trình quản lý mô hình ngôn ngữ phân giải `,c.jsx(n.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — thực thể trình ghi nhật ký chẩn đoán.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái-kết-quả--mức-dùng-token`,children:`Trạng thái kết quả & mức dùng token`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao nông của kết quả hoàn tất, lỗi hoặc bị hủy gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về bản sao thống kê tổng token tích lũy (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`totalTokens`}),`, `,c.jsx(n.code,{children:`requests`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Khôi phục hoặc ghi đè thống kê tổng token (chuẩn hóa giá trị không hợp lệ về `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token về không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thực-thi-tạo-nội-dung`,children:`Thực thi tạo nội dung`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Thực thi tạo nội dung không phát luồng qua `,c.jsx(n.code,{children:`generateText()`}),` của Vercel AI SDK với chuyển tiếp trực tiếp `,c.jsx(n.code,{children:`maxRetries`}),` và `,c.jsx(n.code,{children:`timeout`}),`, đầu ra có cấu trúc `,c.jsx(n.code,{children:`output`}),`, tham số công cụ, tín hiệu hủy liên kết và báo cáo đầy đủ trạng thái, token, lỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(n.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(n.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — các tùy chọn `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`exitOnError`}),` và `,c.jsx(n.code,{children:`onBeforeRequest`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả có cấu trúc gồm `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`completed`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, thông tin công cụ, `,c.jsx(n.code,{children:`responseMessages`}),` và `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Tóm tắt kiến trúc sạch.' }],
  { system: 'Trả lời trong hai câu.' }
)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Thực thi phát luồng qua `,c.jsx(n.code,{children:`streamText()`}),` của Vercel AI SDK (ưu tiên `,c.jsx(n.code,{children:`result.stream`}),` và dự phòng `,c.jsx(n.code,{children:`result.fullStream`}),` / `,c.jsx(n.code,{children:`result.textStream`}),`) và trả về các sự kiện `,c.jsx(n.code,{children:`AiStreamEvent`}),` chuẩn hóa (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(n.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(n.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — các tùy chọn `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`onBeforeRequest`}),`, `,c.jsx(n.code,{children:`onStart`}),` và `,c.jsx(n.code,{children:`onError`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Tính 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Thực thi phát luồng qua `,c.jsx(n.code,{children:`streamText()`}),` của Vercel AI SDK theo vòng đời luồng thống nhất, trả về các đoạn văn bản không rỗng và lưu siêu dữ liệu cuối cùng vào `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(n.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(n.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — tùy chọn thực thi luồng và callback vòng đời.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Xin chào!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — chuỗi system prompt tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — tham số gọi công cụ (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: OutputInterface<TOutput>`}),` — đặc tả đầu ra có cấu trúc của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài được liên kết với `,c.jsx(n.code,{children:`config.options.abortSignal`}),` để hủy quá trình tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError?: boolean`}),` — có gọi `,c.jsx(n.code,{children:`process.exit(1)`}),` khi lỗi không thể phục hồi trên Node.js hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — hook bất đồng bộ chạy một lần trước khi gọi `,c.jsx(n.code,{children:`generateText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — chuỗi system prompt tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — tham số gọi công cụ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng bên ngoài được liên kết với `,c.jsx(n.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — hook bất đồng bộ chạy trước khi bắt đầu luồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onStart?: () => void`}),` — callback được gọi khi `,c.jsx(n.code,{children:`streamText()`}),` bắt đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onError?: (error: unknown) => void`}),` — callback được gọi một lần khi luồng phát sinh lỗi (không gọi khi người dùng chủ động hủy).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};