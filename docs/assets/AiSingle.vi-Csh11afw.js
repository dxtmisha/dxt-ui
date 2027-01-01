import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiSingle - AI Client chính`}),`
`,c.jsx(t.h1,{id:`lớp-aisingle`,children:`Lớp AiSingle`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiSingle`}),` là `,c.jsx(t.strong,{children:`AI Client đơn yêu cầu (Single-Request) chính`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`, được xây dựng trên Vercel AI SDK (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`, `,c.jsx(t.code,{children:`Output.object`}),`). Được thiết kế chuyên biệt cho các tác vụ tạo nội dung đơn lẻ phi trạng thái, lớp kết hợp lười `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),`, `,c.jsx(t.code,{children:`AiContents`}),` và `,c.jsx(t.code,{children:`AiPrompt`}),` để hỗ trợ lắp ráp yêu cầu đa phương thức, tạo dữ liệu JSON theo schema, gọi công cụ nhiều bước (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`), nén hình ảnh tự động, lưu bộ nhớ đệm qua `,c.jsx(t.code,{children:`AiProviders`}),`, thử lại và giới hạn thời gian gốc của Vercel AI SDK (`,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`) và truy xuất đầy đủ trạng thái, lỗi cũng như mức tiêu thụ token.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi đơn yêu cầu phi trạng thái (Stateless Single-Shot)`}),` — gửi yêu cầu độc lập mà không lưu lịch sử hội thoại; gọi `,c.jsx(t.code,{children:`reset()`}),` để xóa bộ đệm ngữ cảnh nhưng vẫn giữ lại mô hình và công cụ đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Báo cáo lỗi, trạng thái & token minh bạch`}),` — `,c.jsx(t.code,{children:`generateResult()`}),`, `,c.jsx(t.code,{children:`generateObjectResult()`}),` và `,c.jsx(t.code,{children:`getLastResult()`}),` trả về `,c.jsx(t.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` mà không nuốt lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu ra có cấu trúc theo Schema (Structured Output)`}),` — `,c.jsx(t.code,{children:`generateObject()`}),` và `,c.jsx(t.code,{children:`generateObjectResult()`}),` đảm bảo trả về đối tượng JSON khớp với Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK hoặc `,c.jsx(t.code,{children:`JSONSchema7`}),` qua `,c.jsx(t.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Công cụ & vòng lặp nhiều bước (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`)`]}),` — quản lý công cụ qua `,c.jsx(t.code,{children:`getTools()`}),` hoặc tùy chọn khởi tạo, tự động áp dụng vòng lặp nhiều bước (`,c.jsx(t.code,{children:`stepCountIs(5)`}),` mặc định khi có công cụ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thử lại & thời gian chờ gốc của SDK, phát luồng & nén ảnh`}),` — chuyển tiếp trực tiếp `,c.jsx(t.code,{children:`maxRetries`}),` và `,c.jsx(t.code,{children:`timeoutMs`}),` (dưới dạng `,c.jsx(t.code,{children:`timeout`}),`) tới `,c.jsx(t.code,{children:`generateText()`}),` và `,c.jsx(t.code,{children:`streamText()`}),` của Vercel AI SDK, phát luồng văn bản hoặc sự kiện định kiểu qua `,c.jsx(t.code,{children:`generateStream()`}),` và `,c.jsx(t.code,{children:`generateFullStream()`}),`, đồng thời tự động nén hình ảnh khi bật `,c.jsx(t.code,{children:`compress`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — các tùy chọn cấu hình ban đầu (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý `,c.jsx(t.code,{children:`AiConfig`}),` để đọc và cập nhật thiết lập client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý nội dung văn bản `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh & nén `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao kết quả của lần tạo hoặc phát luồng gần nhất (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`error`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình quản lý mô hình ngôn ngữ `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(t.code,{children:`AiTools`}),` (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của các yêu cầu hoàn tất trên client này.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ prompt, hình ảnh, tệp và nội dung văn bản đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Thực thi một yêu cầu tạo nội dung AI đơn lẻ qua `,c.jsx(t.code,{children:`generateText()`}),` với chuyển tiếp `,c.jsx(t.code,{children:`maxRetries`}),` và `,c.jsx(t.code,{children:`timeout`}),` gốc của Vercel AI SDK và trả về chuỗi văn bản phản hồi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = true`}),` — có kết thúc tiến trình Node.js (`,c.jsx(t.code,{children:`process.exit(1)`}),`) khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — chuỗi văn bản phản hồi (hoặc `,c.jsx(t.code,{children:`''`}),` khi bị hủy, chưa cấu hình nhà cung cấp hoặc lỗi khi `,c.jsx(t.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reply = await ai.generate('Tóm tắt kiến trúc.', false)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Phát luồng các sự kiện tạo nội dung định kiểu (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) qua `,c.jsx(t.code,{children:`streamText()`}),`, chuyển tiếp các công cụ đã đăng ký và ghi lại siêu dữ liệu cuối cùng vào `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Tính toán và giải thích.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generateobject`,children:c.jsx(t.code,{children:`generateObject`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng JSON tuân thủ schema qua `,c.jsx(t.code,{children:`Output.object()`}),` của Vercel AI SDK và trả về đối tượng đã phân tích.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema xác thực mục tiêu (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`JSONSchema7`}),` hoặc `,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — đối tượng khớp schema hoặc `,c.jsx(t.code,{children:`undefined`}),` khi thất bại/hủy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
  {
    type: 'object',
    properties: {
      name: { type: 'string' },
      urgent: { type: 'boolean' }
    },
    required: ['name', 'urgent']
  },
  'Xin chào, tôi là Alex và máy chủ đang gặp sự cố!'
)
`})}),`
`,c.jsx(t.h4,{id:`generateobjectresult`,children:c.jsx(t.code,{children:`generateObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng tuân thủ schema và trả về đầy đủ `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),` gồm `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, siêu dữ liệu công cụ và `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema mục tiêu hoặc tùy chọn schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả tạo đối tượng đầy đủ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Khoản hoàn tiền của tôi ở đâu?'
)
`})}),`
`,c.jsx(t.h4,{id:`generateresult`,children:c.jsx(t.code,{children:`generateResult`})}),`
`,c.jsxs(t.p,{children:[`Thực thi tạo nội dung đơn lẻ và trả về đối tượng `,c.jsx(t.code,{children:`AiGenerateResult`}),` đầy đủ gồm `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, siêu dữ liệu công cụ và `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — kết quả tạo nội dung có cấu trúc kèm trạng thái, token và lỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Phân loại yêu cầu này.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Phát luồng từng đoạn văn bản không rỗng qua `,c.jsx(t.code,{children:`streamText()`}),`, chuyển tiếp các công cụ đã đăng ký và ghi lại siêu dữ liệu cuối cùng vào `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Liệt kê 3 cải tiến.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — định danh duy nhất tùy chọn để lưu bộ nhớ đệm thực thể nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — tên nhà cung cấp đã đăng ký trong `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — khóa API của nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — định danh mô hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API tùy chỉnh của nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — tiêu đề HTTP tùy chỉnh gửi kèm yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — tùy chọn hoặc công tắc nén hình ảnh (`,c.jsx(t.code,{children:`true`}),` cho mặc định, `,c.jsx(t.code,{children:`false`}),` để tắt).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxRetries?: number`}),` — số lần thử lại tối đa được chuyển tiếp tới Vercel AI SDK (mặc định `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — thời gian chờ yêu cầu tùy chọn tính bằng mili giây, chuyển tiếp thành `,c.jsx(t.code,{children:`timeout`}),` của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger?: AiLoggerOption`}),` — công tắc ghi nhật ký hoặc hàm xử lý tùy chỉnh (`,c.jsx(t.code,{children:`true`}),` mặc định, `,c.jsx(t.code,{children:`false`}),` để tắt).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — các tùy chọn bổ sung cho nhà cung cấp và quá trình tạo nội dung của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — tập công cụ ban đầu khả dụng cho mô hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — điều kiện dừng hoặc số bước tối đa ban đầu của vòng lặp gọi công cụ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: AiGenerateStatus`}),` — trạng thái kết quả thực thi (`,c.jsx(t.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`completed: boolean`}),` — quá trình tạo nội dung có hoàn tất thành công hay không (`,c.jsx(t.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — văn bản phản hồi được tạo (chuỗi rỗng nếu bị hủy hoặc lỗi).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: TOutput`}),` — đối tượng có cấu trúc đã phân tích khi tạo theo schema thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: FinishReason`}),` — lý do kết thúc của mô hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — thống kê tổng hợp mức tiêu thụ token qua tất cả các bước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — danh sách lượt gọi công cụ đã thực thi qua các bước, nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — kết quả thực thi công cụ qua các bước, nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseMessages?: ModelMessage[]`}),` — các thông điệp phản hồi qua tất cả các bước, nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — lỗi hoặc lý do hủy được ghi nhận khi không thành công.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};