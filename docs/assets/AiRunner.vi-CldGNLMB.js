import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiRunner - Bộ thực thi tạo nội dung & phát luồng`}),`
`,c.jsx(t.h1,{id:`lớp-airunner`,children:`Lớp AiRunner`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiRunner`}),` là `,c.jsx(t.strong,{children:`Bộ thực thi tạo nội dung & phát luồng cốt lõi`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Lớp điều phối khởi tạo mô hình lười (`,c.jsx(t.code,{children:`AiModel`}),`), hook tiền xử lý (như nén hình ảnh), lời gọi `,c.jsx(t.code,{children:`generateText()`}),` và `,c.jsx(t.code,{children:`streamText()`}),` của Vercel AI SDK, chuyển tiếp trực tiếp `,c.jsx(t.code,{children:`maxRetries`}),` và `,c.jsx(t.code,{children:`timeout`}),` sang SDK, liên kết `,c.jsx(t.code,{children:`AbortSignal`}),` qua `,c.jsx(t.code,{children:`linkAbortSignals`}),`, luồng thống nhất (`,c.jsx(t.code,{children:`generateStream()`}),` / `,c.jsx(t.code,{children:`generateFullStream()`}),`), thống kê tổng token và ghi nhật ký chẩn đoán (`,c.jsx(t.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đường ống thực thi thống nhất`}),` — vận hành tạo văn bản, JSON theo schema, gọi công cụ, luồng văn bản và luồng sự kiện định kiểu cho cả `,c.jsx(t.code,{children:`AiSingle`}),` và `,c.jsx(t.code,{children:`AiChat`}),` thông qua vòng đời `,c.jsx(t.code,{children:`executeStream()`}),` dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thử lại & giới hạn thời gian gốc của Vercel AI SDK`}),` — chuyển tiếp `,c.jsx(t.code,{children:`maxRetries`}),` đã chuẩn hóa và `,c.jsx(t.code,{children:`timeoutMs`}),` (dưới dạng `,c.jsx(t.code,{children:`timeout`}),`) trực tiếp vào `,c.jsx(t.code,{children:`generateText()`}),` và `,c.jsx(t.code,{children:`streamText()`}),`, giữ nguyên các ghi đè hợp lệ trong `,c.jsx(t.code,{children:`config.options`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết tín hiệu hủy & phân biệt với quá hạn`}),` — hợp nhất `,c.jsx(t.code,{children:`config.options.abortSignal`}),` và `,c.jsx(t.code,{children:`abortSignal`}),` của lời gọi bằng `,c.jsx(t.code,{children:`linkAbortSignals`}),` kèm tự động dọn listener trong `,c.jsx(t.code,{children:`finally`}),`, phân biệt rõ hủy từ người gọi (`,c.jsx(t.code,{children:`status: 'aborted'`}),`) với lỗi quá hạn thời gian hoặc lỗi nhà cung cấp (`,c.jsx(t.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập siêu dữ liệu bền vững & bản chụp phòng thủ`}),` — phân giải song song siêu dữ liệu luồng (`,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`toolCalls`}),`, `,c.jsx(t.code,{children:`toolResults`}),`, `,c.jsx(t.code,{children:`responseMessages`}),`) qua `,c.jsx(t.code,{children:`Promise.allSettled`}),`, tích lũy tổng token trong `,c.jsx(t.code,{children:`getTotalUsage()`}),` và trả về bản sao nông từ `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình client cung cấp `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, headers và tùy chọn gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: AiModel`}),` — trình quản lý mô hình ngôn ngữ phân giải `,c.jsx(t.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — thực thể trình ghi nhật ký chẩn đoán.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái-kết-quả--mức-dùng-token`,children:`Trạng thái kết quả & mức dùng token`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao nông của kết quả hoàn tất, lỗi hoặc bị hủy gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về bản sao thống kê tổng token tích lũy (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`totalTokens`}),`, `,c.jsx(t.code,{children:`requests`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Khôi phục hoặc ghi đè thống kê tổng token (chuẩn hóa giá trị không hợp lệ về `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token về không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thực-thi-tạo-nội-dung`,children:`Thực thi tạo nội dung`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Thực thi tạo nội dung không phát luồng qua `,c.jsx(t.code,{children:`generateText()`}),` của Vercel AI SDK với chuyển tiếp trực tiếp `,c.jsx(t.code,{children:`maxRetries`}),` và `,c.jsx(t.code,{children:`timeout`}),`, đầu ra có cấu trúc `,c.jsx(t.code,{children:`output`}),`, tham số công cụ, tín hiệu hủy liên kết và báo cáo đầy đủ trạng thái, token, lỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(t.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(t.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — các tùy chọn `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`exitOnError`}),` và `,c.jsx(t.code,{children:`onBeforeRequest`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả có cấu trúc gồm `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`completed`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, thông tin công cụ, `,c.jsx(t.code,{children:`responseMessages`}),` và `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Tóm tắt kiến trúc sạch.' }],
  { system: 'Trả lời trong hai câu.' }
)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Thực thi phát luồng qua `,c.jsx(t.code,{children:`streamText()`}),` của Vercel AI SDK (ưu tiên `,c.jsx(t.code,{children:`result.stream`}),` và dự phòng `,c.jsx(t.code,{children:`result.fullStream`}),` / `,c.jsx(t.code,{children:`result.textStream`}),`) và trả về các sự kiện `,c.jsx(t.code,{children:`AiStreamEvent`}),` chuẩn hóa (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(t.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(t.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — các tùy chọn `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`onBeforeRequest`}),`, `,c.jsx(t.code,{children:`onStart`}),` và `,c.jsx(t.code,{children:`onError`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Tính 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Thực thi phát luồng qua `,c.jsx(t.code,{children:`streamText()`}),` của Vercel AI SDK theo vòng đời luồng thống nhất, trả về các đoạn văn bản không rỗng và lưu siêu dữ liệu cuối cùng vào `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — hàm tạo mảng `,c.jsx(t.code,{children:`ModelMessage[]`}),` sau khi `,c.jsx(t.code,{children:`onBeforeRequest`}),` hoàn tất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — tùy chọn thực thi luồng và callback vòng đời.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Xin chào!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — chuỗi system prompt tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — tham số gọi công cụ (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: OutputInterface<TOutput>`}),` — đặc tả đầu ra có cấu trúc của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài được liên kết với `,c.jsx(t.code,{children:`config.options.abortSignal`}),` để hủy quá trình tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError?: boolean`}),` — có gọi `,c.jsx(t.code,{children:`process.exit(1)`}),` khi lỗi không thể phục hồi trên Node.js hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — hook bất đồng bộ chạy một lần trước khi gọi `,c.jsx(t.code,{children:`generateText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — chuỗi system prompt tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — tham số gọi công cụ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng bên ngoài được liên kết với `,c.jsx(t.code,{children:`config.options.abortSignal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — hook bất đồng bộ chạy trước khi bắt đầu luồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onStart?: () => void`}),` — callback được gọi khi `,c.jsx(t.code,{children:`streamText()`}),` bắt đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onError?: (error: unknown) => void`}),` — callback được gọi một lần khi luồng phát sinh lỗi (không gọi khi người dùng chủ động hủy).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};