import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiChat - AI Chat Client nhiều lượt`}),`
`,c.jsx(t.h1,{id:`lớp-aichat`,children:`Lớp AiChat`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiChat`}),` là `,c.jsx(t.strong,{children:`AI Chat Client nhiều lượt có trạng thái (Stateful Multi-Turn)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Kế thừa `,c.jsx(t.code,{children:`AiBase`}),` và tích hợp trình quản lý lịch sử hội thoại `,c.jsx(t.code,{children:`AiMessages`}),` cùng trình quản lý vòng đời `,c.jsx(t.code,{children:`AiChatLifecycle`}),` (trạng thái, đồng thời và hủy yêu cầu), lớp hỗ trợ lưu lượt hội thoại theo giao dịch nguyên tử, tạo đối tượng JSON theo schema, bảo toàn lịch sử gọi công cụ nhiều bước lẫn công cụ phía client, chỉnh sửa và phân nhánh tin nhắn cũ, tạo lại câu trả lời cuối, bốn chính sách đồng thời (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`), callback vòng đời độc lập UI framework, hủy yêu cầu (`,c.jsx(t.code,{children:`abort()`}),`) và tuần tự hóa phiên JSON không mất dữ liệu (`,c.jsx(t.code,{children:`toJSON()`}),` / `,c.jsx(t.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lịch sử nhiều lượt theo giao dịch`}),` — chỉ ghi cặp tin nhắn người dùng/trợ lý (bao gồm các bước `,c.jsx(t.code,{children:`tool-call`}),` và `,c.jsx(t.code,{children:`tool-result`}),`) vào `,c.jsx(t.code,{children:`AiMessages`}),` và xóa tệp đính kèm của lượt khi hoàn tất thành công (hoặc lưu một phần khi bật `,c.jsx(t.code,{children:`commitPartialOnAbort`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo lại & chỉnh sửa phân nhánh`}),` — `,c.jsx(t.code,{children:`regenerate*()`}),` và `,c.jsx(t.code,{children:`editMessage*()`}),` cập nhật nguyên tử lịch sử từ lượt chỉ định mà không làm hỏng hội thoại hiện tại nếu yêu cầu gặp lỗi hoặc bị hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm soát đồng thời linh hoạt`}),` — hỗ trợ `,c.jsx(t.code,{children:`'reject'`}),` (mặc định), `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` (hàng đợi FIFO) và `,c.jsx(t.code,{children:`'allow'`}),` cho các yêu cầu chồng lấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook vòng đời Headless & tuần tự hóa phiên`}),` — thông báo qua `,c.jsx(t.code,{children:`AiChatCallbacks`}),` (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`) và lưu/khôi phục toàn bộ phiên qua `,c.jsx(t.code,{children:`toJSON()`}),` và `,c.jsx(t.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiChatConfigOptions = {}`}),` — các tùy chọn cấu hình client, công cụ, lịch sử (`,c.jsx(t.code,{children:`messages`}),`, `,c.jsx(t.code,{children:`maxMessages`}),`, `,c.jsx(t.code,{children:`trimToUserStart`}),`), `,c.jsx(t.code,{children:`concurrency`}),`, `,c.jsx(t.code,{children:`commitPartialOnAbort`}),` và `,c.jsx(t.code,{children:`callbacks`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái--truy-cập-trình-quản-lý`,children:`Kiểm tra trạng thái & truy cập trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi văn bản luồng dang dở được lưu vào lịch sử lúc hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi có ít nhất một yêu cầu chat đang chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Trả về bản sao nông của các callback vòng đời đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Trả về chính sách đồng thời hiện tại (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` hoặc `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(t.code,{children:`AiConfig`}),` kế thừa từ `,c.jsx(t.code,{children:`AiBase`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý văn bản tĩnh `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao phòng thủ của kết quả tạo hoặc phát luồng gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Trả về trình quản lý vòng đời `,c.jsx(t.code,{children:`AiChatLifecycle`}),` điều phối trạng thái, khe đồng thời và bộ điều khiển hủy yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessages(): AiMessages`}),` — Khởi tạo lười và trả về trình quản lý lịch sử hội thoại `,c.jsx(t.code,{children:`AiMessages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình quản lý mô hình ngôn ngữ `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Trả về trạng thái vòng đời hiện tại của phiên chat (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),` hoặc `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(t.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của phiên.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-vòng-đời--tuần-tự-hóa-phiên`,children:`Cấu hình, vòng đời & tuần tự hóa phiên`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Thay thế các callback vòng đời đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Bật hoặc tắt lưu văn bản luồng một phần khi bị hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Cập nhật chính sách đồng thời cho các yêu cầu chồng lấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa system prompt, tệp đính kèm đầu vào và toàn bộ lịch sử hội thoại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetMessages(): this`}),` — Chỉ xóa lịch sử tin nhắn nhưng giữ nguyên system prompt, công cụ và cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(reason?: unknown): this`}),` — Hủy tất cả các yêu cầu `,c.jsx(t.code,{children:`send*()`}),`, `,c.jsx(t.code,{children:`regenerate*()`}),` và `,c.jsx(t.code,{children:`editMessage*()`}),` đang chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiChatSnapshot`}),` — Xuất system prompt, danh sách tin nhắn kèm siêu dữ liệu, giới hạn lịch sử và tổng token thành bản chụp JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Khôi phục lịch sử, system prompt và bộ đếm token từ bản chụp (tự xóa prompt/usage cũ nếu không có trong `,c.jsx(t.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`gửi-tin-nhắn`,children:`Gửi tin nhắn`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Gửi tin nhắn người dùng, lưu lượt hỏi/đáp vào `,c.jsx(t.code,{children:`AiMessages`}),` khi thành công, xóa tệp đính kèm của lượt và trả về chuỗi phản hồi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng (tùy chọn khi đã có tệp đính kèm/ngữ cảnh).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — văn bản phản hồi của trợ lý (hoặc `,c.jsx(t.code,{children:`''`}),` khi thất bại/hủy).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const answer = await chat.send('Giải thích kiểu có điều kiện trong TypeScript.')
`})}),`
`,c.jsx(t.h4,{id:`sendresult`,children:c.jsx(t.code,{children:`sendResult`})}),`
`,c.jsxs(t.p,{children:[`Gửi tin nhắn người dùng và trả về đối tượng `,c.jsx(t.code,{children:`AiGenerateResult`}),` đầy đủ (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, thông tin công cụ và `,c.jsx(t.code,{children:`error`}),`), lưu lượt vào lịch sử khi thành công.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — kết quả tạo nội dung đầy đủ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Kiểm tra tồn kho cho mã SKU-10.')
`})}),`
`,c.jsx(t.h4,{id:`sendobject`,children:c.jsx(t.code,{children:`sendObject`})}),`
`,c.jsxs(t.p,{children:[`Gửi tin nhắn người dùng, tạo đối tượng JSON tuân thủ schema qua `,c.jsx(t.code,{children:`Output.object()`}),`, lưu lượt vào lịch sử và trả về đối tượng đã phân tích.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema xác thực mục tiêu (Zod, Standard Schema, `,c.jsx(t.code,{children:`Schema`}),` AI SDK, `,c.jsx(t.code,{children:`JSONSchema7`}),` hoặc `,c.jsx(t.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — đối tượng khớp `,c.jsx(t.code,{children:`schema`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),` khi lỗi/hủy.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Đề xuất bước tiếp theo.'
)
`})}),`
`,c.jsx(t.h4,{id:`sendobjectresult`,children:c.jsx(t.code,{children:`sendObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Gửi tin nhắn người dùng, tạo đối tượng theo schema, lưu lượt khi thành công và trả về đầy đủ `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema mục tiêu hoặc tùy chọn schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả tạo đối tượng đầy đủ gồm `,c.jsx(t.code,{children:`output`}),` và `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Phê duyệt triển khai?'
)
`})}),`
`,c.jsx(t.h4,{id:`sendstream`,children:c.jsx(t.code,{children:`sendStream`})}),`
`,c.jsxs(t.p,{children:[`Phát luồng từng đoạn phản hồi của trợ lý và lưu lượt hoàn chỉnh vào `,c.jsx(t.code,{children:`AiMessages`}),` khi luồng kết thúc không lỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Viết một bài thơ haiku.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h4,{id:`sendfullstream`,children:c.jsx(t.code,{children:`sendFullStream`})}),`
`,c.jsxs(t.p,{children:[`Phát luồng các sự kiện `,c.jsx(t.code,{children:`AiStreamEvent`}),` định kiểu (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`), kích hoạt callback công cụ và lưu lượt khi hoàn tất.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Phân tích đơn hàng #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`tạo-lại--chỉnh-sửa-tin-nhắn`,children:`Tạo lại & chỉnh sửa tin nhắn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Tạo lại câu trả lời cho tin nhắn `,c.jsx(t.code,{children:`'user'`}),` gần nhất và trả về chuỗi văn bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Tạo lại câu trả lời cho tin nhắn `,c.jsx(t.code,{children:`'user'`}),` gần nhất và trả về đầy đủ `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Phát luồng văn bản tạo lại cho tin nhắn `,c.jsx(t.code,{children:`'user'`}),` gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Phát luồng các sự kiện `,c.jsx(t.code,{children:`AiStreamEvent`}),` khi tạo lại câu trả lời cuối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Cập nhật tin nhắn `,c.jsx(t.code,{children:`'user'`}),` tại `,c.jsx(t.code,{children:`index`}),`, cắt bỏ các lượt sau khi thành công và trả về câu trả lời mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Cập nhật tin nhắn `,c.jsx(t.code,{children:`'user'`}),` tại `,c.jsx(t.code,{children:`index`}),` và trả về đầy đủ `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Phát luồng câu trả lời mới sau khi chỉnh sửa tin nhắn `,c.jsx(t.code,{children:`'user'`}),` tại `,c.jsx(t.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiBaseConfigOptions`}),` — toàn bộ tùy chọn của `,c.jsx(t.code,{children:`AiConfig`}),` và thiết lập `,c.jsx(t.code,{children:`AiTools`}),` ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages?: ModelMessage[]`}),` — lịch sử hội thoại ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — giới hạn số tin nhắn cửa sổ trượt tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — có bỏ các tin nhắn đầu không phải `,c.jsx(t.code,{children:`'user'`}),` khi cắt lịch sử hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency?: AiChatConcurrency`}),` — chính sách đồng thời (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`commitPartialOnAbort?: boolean`}),` — có lưu văn bản luồng dang dở khi hủy hay không (mặc định `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbacks?: AiChatCallbacks`}),` — các callback vòng đời (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`version: 1`}),` — phiên bản định dạng bản chụp phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — văn bản system prompt tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — danh sách bản ghi tin nhắn kèm siêu dữ liệu `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),` và `,c.jsx(t.code,{children:`model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — giới hạn số lượng tin nhắn tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — cờ cắt bắt đầu từ lượt người dùng tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalUsage?: AiTotalUsage`}),` — thống kê tổng token tích lũy của phiên.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};