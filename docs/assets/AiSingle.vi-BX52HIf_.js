import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiSingle - AI Client chính`}),`
`,c.jsx(n.h1,{id:`lớp-aisingle`,children:`Lớp AiSingle`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiSingle`}),` là `,c.jsx(n.strong,{children:`AI Client đơn yêu cầu (Single-Request) chính`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`, được xây dựng trên Vercel AI SDK (`,c.jsx(n.code,{children:`generateText`}),`, `,c.jsx(n.code,{children:`streamText`}),`, `,c.jsx(n.code,{children:`Output.object`}),`). Được thiết kế chuyên biệt cho các tác vụ tạo nội dung đơn lẻ phi trạng thái, lớp kết hợp lười `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),`, `,c.jsx(n.code,{children:`AiContents`}),` và `,c.jsx(n.code,{children:`AiPrompt`}),` để hỗ trợ lắp ráp yêu cầu đa phương thức, tạo dữ liệu JSON theo schema, gọi công cụ nhiều bước (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`), nén hình ảnh tự động, lưu bộ nhớ đệm qua `,c.jsx(n.code,{children:`AiProviders`}),`, thử lại và giới hạn thời gian gốc của Vercel AI SDK (`,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`) và truy xuất đầy đủ trạng thái, lỗi cũng như mức tiêu thụ token.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi đơn yêu cầu phi trạng thái (Stateless Single-Shot)`}),` — gửi yêu cầu độc lập mà không lưu lịch sử hội thoại; gọi `,c.jsx(n.code,{children:`reset()`}),` để xóa bộ đệm ngữ cảnh nhưng vẫn giữ lại mô hình và công cụ đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Báo cáo lỗi, trạng thái & token minh bạch`}),` — `,c.jsx(n.code,{children:`generateResult()`}),`, `,c.jsx(n.code,{children:`generateObjectResult()`}),` và `,c.jsx(n.code,{children:`getLastResult()`}),` trả về `,c.jsx(n.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` mà không nuốt lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu ra có cấu trúc theo Schema (Structured Output)`}),` — `,c.jsx(n.code,{children:`generateObject()`}),` và `,c.jsx(n.code,{children:`generateObjectResult()`}),` đảm bảo trả về đối tượng JSON khớp với Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK hoặc `,c.jsx(n.code,{children:`JSONSchema7`}),` qua `,c.jsx(n.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Công cụ & vòng lặp nhiều bước (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`)`]}),` — quản lý công cụ qua `,c.jsx(n.code,{children:`getTools()`}),` hoặc tùy chọn khởi tạo, tự động áp dụng vòng lặp nhiều bước (`,c.jsx(n.code,{children:`stepCountIs(5)`}),` mặc định khi có công cụ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thử lại & thời gian chờ gốc của SDK, phát luồng & nén ảnh`}),` — chuyển tiếp trực tiếp `,c.jsx(n.code,{children:`maxRetries`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` (dưới dạng `,c.jsx(n.code,{children:`timeout`}),`) tới `,c.jsx(n.code,{children:`generateText()`}),` và `,c.jsx(n.code,{children:`streamText()`}),` của Vercel AI SDK, phát luồng văn bản hoặc sự kiện định kiểu qua `,c.jsx(n.code,{children:`generateStream()`}),` và `,c.jsx(n.code,{children:`generateFullStream()`}),`, đồng thời tự động nén hình ảnh khi bật `,c.jsx(n.code,{children:`compress`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — các tùy chọn cấu hình ban đầu (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý `,c.jsx(n.code,{children:`AiConfig`}),` để đọc và cập nhật thiết lập client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý nội dung văn bản `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh & nén `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao kết quả của lần tạo hoặc phát luồng gần nhất (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`error`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình quản lý mô hình ngôn ngữ `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(n.code,{children:`AiTools`}),` (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của các yêu cầu hoàn tất trên client này.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ prompt, hình ảnh, tệp và nội dung văn bản đã tích lũy và trả về thực thể hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-nội-dung`,children:`Tạo nội dung`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Thực thi một yêu cầu tạo nội dung AI đơn lẻ qua `,c.jsx(n.code,{children:`generateText()`}),` với chuyển tiếp `,c.jsx(n.code,{children:`maxRetries`}),` và `,c.jsx(n.code,{children:`timeout`}),` gốc của Vercel AI SDK và trả về chuỗi văn bản phản hồi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = true`}),` — có kết thúc tiến trình Node.js (`,c.jsx(n.code,{children:`process.exit(1)`}),`) khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — chuỗi văn bản phản hồi (hoặc `,c.jsx(n.code,{children:`''`}),` khi bị hủy, chưa cấu hình nhà cung cấp hoặc lỗi khi `,c.jsx(n.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const reply = await ai.generate('Tóm tắt kiến trúc.', false)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Phát luồng các sự kiện tạo nội dung định kiểu (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`) qua `,c.jsx(n.code,{children:`streamText()`}),`, chuyển tiếp các công cụ đã đăng ký và ghi lại siêu dữ liệu cuối cùng vào `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Tính toán và giải thích.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generateobject`,children:c.jsx(n.code,{children:`generateObject`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng JSON tuân thủ schema qua `,c.jsx(n.code,{children:`Output.object()`}),` của Vercel AI SDK và trả về đối tượng đã phân tích.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema xác thực mục tiêu (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`JSONSchema7`}),` hoặc `,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — đối tượng khớp schema hoặc `,c.jsx(n.code,{children:`undefined`}),` khi thất bại/hủy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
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
`,c.jsx(n.h4,{id:`generateobjectresult`,children:c.jsx(n.code,{children:`generateObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng tuân thủ schema và trả về đầy đủ `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),` gồm `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, siêu dữ liệu công cụ và `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema mục tiêu hoặc tùy chọn schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả tạo đối tượng đầy đủ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Khoản hoàn tiền của tôi ở đâu?'
)
`})}),`
`,c.jsx(n.h4,{id:`generateresult`,children:c.jsx(n.code,{children:`generateResult`})}),`
`,c.jsxs(n.p,{children:[`Thực thi tạo nội dung đơn lẻ và trả về đối tượng `,c.jsx(n.code,{children:`AiGenerateResult`}),` đầy đủ gồm `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, siêu dữ liệu công cụ và `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy yêu cầu tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — kết quả tạo nội dung có cấu trúc kèm trạng thái, token và lỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Phân loại yêu cầu này.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Phát luồng từng đoạn văn bản không rỗng qua `,c.jsx(n.code,{children:`streamText()`}),`, chuyển tiếp các công cụ đã đăng ký và ghi lại siêu dữ liệu cuối cùng vào `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — chuỗi đầu vào động của người dùng (tùy chọn khi ngữ cảnh hoặc tệp đính kèm đã được thêm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy luồng tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Liệt kê 3 cải tiến.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — định danh duy nhất tùy chọn để lưu bộ nhớ đệm thực thể nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — tên nhà cung cấp đã đăng ký trong `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — khóa API của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — định danh mô hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tùy chỉnh của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — tiêu đề HTTP tùy chỉnh gửi kèm yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — tùy chọn hoặc công tắc nén hình ảnh (`,c.jsx(n.code,{children:`true`}),` cho mặc định, `,c.jsx(n.code,{children:`false`}),` để tắt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — số lần thử lại tối đa được chuyển tiếp tới Vercel AI SDK (mặc định `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — thời gian chờ yêu cầu tùy chọn tính bằng mili giây, chuyển tiếp thành `,c.jsx(n.code,{children:`timeout`}),` của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — công tắc ghi nhật ký hoặc hàm xử lý tùy chỉnh (`,c.jsx(n.code,{children:`true`}),` mặc định, `,c.jsx(n.code,{children:`false`}),` để tắt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — các tùy chọn bổ sung cho nhà cung cấp và quá trình tạo nội dung của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — tập công cụ ban đầu khả dụng cho mô hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — điều kiện dừng hoặc số bước tối đa ban đầu của vòng lặp gọi công cụ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: AiGenerateStatus`}),` — trạng thái kết quả thực thi (`,c.jsx(n.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`completed: boolean`}),` — quá trình tạo nội dung có hoàn tất thành công hay không (`,c.jsx(n.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — văn bản phản hồi được tạo (chuỗi rỗng nếu bị hủy hoặc lỗi).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: TOutput`}),` — đối tượng có cấu trúc đã phân tích khi tạo theo schema thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: FinishReason`}),` — lý do kết thúc của mô hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — thống kê tổng hợp mức tiêu thụ token qua tất cả các bước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — danh sách lượt gọi công cụ đã thực thi qua các bước, nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — kết quả thực thi công cụ qua các bước, nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseMessages?: ModelMessage[]`}),` — các thông điệp phản hồi qua tất cả các bước, nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — lỗi hoặc lý do hủy được ghi nhận khi không thành công.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};