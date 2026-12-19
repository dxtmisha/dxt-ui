import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiChat - AI Chat Client nhiều lượt`}),`
`,c.jsx(n.h1,{id:`lớp-aichat`,children:`Lớp AiChat`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiChat`}),` là `,c.jsx(n.strong,{children:`AI Chat Client nhiều lượt có trạng thái (Stateful Multi-Turn)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Kế thừa `,c.jsx(n.code,{children:`AiBase`}),` và tích hợp trình quản lý lịch sử hội thoại `,c.jsx(n.code,{children:`AiMessages`}),` cùng trình quản lý vòng đời `,c.jsx(n.code,{children:`AiChatLifecycle`}),` (trạng thái, đồng thời và hủy yêu cầu), lớp hỗ trợ lưu lượt hội thoại theo giao dịch nguyên tử, tạo đối tượng JSON theo schema, bảo toàn lịch sử gọi công cụ nhiều bước lẫn công cụ phía client, chỉnh sửa và phân nhánh tin nhắn cũ, tạo lại câu trả lời cuối, bốn chính sách đồng thời (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`), callback vòng đời độc lập UI framework, hủy yêu cầu (`,c.jsx(n.code,{children:`abort()`}),`) và tuần tự hóa phiên JSON không mất dữ liệu (`,c.jsx(n.code,{children:`toJSON()`}),` / `,c.jsx(n.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lịch sử nhiều lượt theo giao dịch`}),` — chỉ ghi cặp tin nhắn người dùng/trợ lý (bao gồm các bước `,c.jsx(n.code,{children:`tool-call`}),` và `,c.jsx(n.code,{children:`tool-result`}),`) vào `,c.jsx(n.code,{children:`AiMessages`}),` và xóa tệp đính kèm của lượt khi hoàn tất thành công (hoặc lưu một phần khi bật `,c.jsx(n.code,{children:`commitPartialOnAbort`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo lại & chỉnh sửa phân nhánh`}),` — `,c.jsx(n.code,{children:`regenerate*()`}),` và `,c.jsx(n.code,{children:`editMessage*()`}),` cập nhật nguyên tử lịch sử từ lượt chỉ định mà không làm hỏng hội thoại hiện tại nếu yêu cầu gặp lỗi hoặc bị hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm soát đồng thời linh hoạt`}),` — hỗ trợ `,c.jsx(n.code,{children:`'reject'`}),` (mặc định), `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` (hàng đợi FIFO) và `,c.jsx(n.code,{children:`'allow'`}),` cho các yêu cầu chồng lấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hook vòng đời Headless & tuần tự hóa phiên`}),` — thông báo qua `,c.jsx(n.code,{children:`AiChatCallbacks`}),` (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`) và lưu/khôi phục toàn bộ phiên qua `,c.jsx(n.code,{children:`toJSON()`}),` và `,c.jsx(n.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiChatConfigOptions = {}`}),` — các tùy chọn cấu hình client, công cụ, lịch sử (`,c.jsx(n.code,{children:`messages`}),`, `,c.jsx(n.code,{children:`maxMessages`}),`, `,c.jsx(n.code,{children:`trimToUserStart`}),`), `,c.jsx(n.code,{children:`concurrency`}),`, `,c.jsx(n.code,{children:`commitPartialOnAbort`}),` và `,c.jsx(n.code,{children:`callbacks`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái--truy-cập-trình-quản-lý`,children:`Kiểm tra trạng thái & truy cập trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi văn bản luồng dang dở được lưu vào lịch sử lúc hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi có ít nhất một yêu cầu chat đang chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Trả về bản sao nông của các callback vòng đời đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Trả về chính sách đồng thời hiện tại (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` hoặc `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(n.code,{children:`AiConfig`}),` kế thừa từ `,c.jsx(n.code,{children:`AiBase`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý văn bản tĩnh `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao phòng thủ của kết quả tạo hoặc phát luồng gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Trả về trình quản lý vòng đời `,c.jsx(n.code,{children:`AiChatLifecycle`}),` điều phối trạng thái, khe đồng thời và bộ điều khiển hủy yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessages(): AiMessages`}),` — Khởi tạo lười và trả về trình quản lý lịch sử hội thoại `,c.jsx(n.code,{children:`AiMessages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình quản lý mô hình ngôn ngữ `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Trả về trạng thái vòng đời hiện tại của phiên chat (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),` hoặc `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(n.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của phiên.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-vòng-đời--tuần-tự-hóa-phiên`,children:`Cấu hình, vòng đời & tuần tự hóa phiên`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Thay thế các callback vòng đời đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Bật hoặc tắt lưu văn bản luồng một phần khi bị hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Cập nhật chính sách đồng thời cho các yêu cầu chồng lấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa system prompt, tệp đính kèm đầu vào và toàn bộ lịch sử hội thoại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetMessages(): this`}),` — Chỉ xóa lịch sử tin nhắn nhưng giữ nguyên system prompt, công cụ và cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(reason?: unknown): this`}),` — Hủy tất cả các yêu cầu `,c.jsx(n.code,{children:`send*()`}),`, `,c.jsx(n.code,{children:`regenerate*()`}),` và `,c.jsx(n.code,{children:`editMessage*()`}),` đang chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiChatSnapshot`}),` — Xuất system prompt, danh sách tin nhắn kèm siêu dữ liệu, giới hạn lịch sử và tổng token thành bản chụp JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Khôi phục lịch sử, system prompt và bộ đếm token từ bản chụp (tự xóa prompt/usage cũ nếu không có trong `,c.jsx(n.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`gửi-tin-nhắn`,children:`Gửi tin nhắn`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Gửi tin nhắn người dùng, lưu lượt hỏi/đáp vào `,c.jsx(n.code,{children:`AiMessages`}),` khi thành công, xóa tệp đính kèm của lượt và trả về chuỗi phản hồi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng (tùy chọn khi đã có tệp đính kèm/ngữ cảnh).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — văn bản phản hồi của trợ lý (hoặc `,c.jsx(n.code,{children:`''`}),` khi thất bại/hủy).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const answer = await chat.send('Giải thích kiểu có điều kiện trong TypeScript.')
`})}),`
`,c.jsx(n.h4,{id:`sendresult`,children:c.jsx(n.code,{children:`sendResult`})}),`
`,c.jsxs(n.p,{children:[`Gửi tin nhắn người dùng và trả về đối tượng `,c.jsx(n.code,{children:`AiGenerateResult`}),` đầy đủ (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, thông tin công cụ và `,c.jsx(n.code,{children:`error`}),`), lưu lượt vào lịch sử khi thành công.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — kết quả tạo nội dung đầy đủ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Kiểm tra tồn kho cho mã SKU-10.')
`})}),`
`,c.jsx(n.h4,{id:`sendobject`,children:c.jsx(n.code,{children:`sendObject`})}),`
`,c.jsxs(n.p,{children:[`Gửi tin nhắn người dùng, tạo đối tượng JSON tuân thủ schema qua `,c.jsx(n.code,{children:`Output.object()`}),`, lưu lượt vào lịch sử và trả về đối tượng đã phân tích.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema xác thực mục tiêu (Zod, Standard Schema, `,c.jsx(n.code,{children:`Schema`}),` AI SDK, `,c.jsx(n.code,{children:`JSONSchema7`}),` hoặc `,c.jsx(n.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — đối tượng khớp `,c.jsx(n.code,{children:`schema`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` khi lỗi/hủy.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Đề xuất bước tiếp theo.'
)
`})}),`
`,c.jsx(n.h4,{id:`sendobjectresult`,children:c.jsx(n.code,{children:`sendObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Gửi tin nhắn người dùng, tạo đối tượng theo schema, lưu lượt khi thành công và trả về đầy đủ `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — schema mục tiêu hoặc tùy chọn schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — có kết thúc tiến trình khi gặp lỗi không thể phục hồi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — kết quả tạo đối tượng đầy đủ gồm `,c.jsx(n.code,{children:`output`}),` và `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Phê duyệt triển khai?'
)
`})}),`
`,c.jsx(n.h4,{id:`sendstream`,children:c.jsx(n.code,{children:`sendStream`})}),`
`,c.jsxs(n.p,{children:[`Phát luồng từng đoạn phản hồi của trợ lý và lưu lượt hoàn chỉnh vào `,c.jsx(n.code,{children:`AiMessages`}),` khi luồng kết thúc không lỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — bộ sinh bất đồng bộ trả về các đoạn văn bản không rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Viết một bài thơ haiku.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h4,{id:`sendfullstream`,children:c.jsx(n.code,{children:`sendFullStream`})}),`
`,c.jsxs(n.p,{children:[`Phát luồng các sự kiện `,c.jsx(n.code,{children:`AiStreamEvent`}),` định kiểu (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`), kích hoạt callback công cụ và lưu lượt khi hoàn tất.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — văn bản tin nhắn người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy bên ngoài tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — bộ sinh bất đồng bộ trả về các sự kiện luồng định kiểu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Phân tích đơn hàng #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h3,{id:`tạo-lại--chỉnh-sửa-tin-nhắn`,children:`Tạo lại & chỉnh sửa tin nhắn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Tạo lại câu trả lời cho tin nhắn `,c.jsx(n.code,{children:`'user'`}),` gần nhất và trả về chuỗi văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Tạo lại câu trả lời cho tin nhắn `,c.jsx(n.code,{children:`'user'`}),` gần nhất và trả về đầy đủ `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Phát luồng văn bản tạo lại cho tin nhắn `,c.jsx(n.code,{children:`'user'`}),` gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Phát luồng các sự kiện `,c.jsx(n.code,{children:`AiStreamEvent`}),` khi tạo lại câu trả lời cuối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Cập nhật tin nhắn `,c.jsx(n.code,{children:`'user'`}),` tại `,c.jsx(n.code,{children:`index`}),`, cắt bỏ các lượt sau khi thành công và trả về câu trả lời mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Cập nhật tin nhắn `,c.jsx(n.code,{children:`'user'`}),` tại `,c.jsx(n.code,{children:`index`}),` và trả về đầy đủ `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Phát luồng câu trả lời mới sau khi chỉnh sửa tin nhắn `,c.jsx(n.code,{children:`'user'`}),` tại `,c.jsx(n.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiBaseConfigOptions`}),` — toàn bộ tùy chọn của `,c.jsx(n.code,{children:`AiConfig`}),` và thiết lập `,c.jsx(n.code,{children:`AiTools`}),` ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages?: ModelMessage[]`}),` — lịch sử hội thoại ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — giới hạn số tin nhắn cửa sổ trượt tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — có bỏ các tin nhắn đầu không phải `,c.jsx(n.code,{children:`'user'`}),` khi cắt lịch sử hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency?: AiChatConcurrency`}),` — chính sách đồng thời (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`commitPartialOnAbort?: boolean`}),` — có lưu văn bản luồng dang dở khi hủy hay không (mặc định `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callbacks?: AiChatCallbacks`}),` — các callback vòng đời (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`version: 1`}),` — phiên bản định dạng bản chụp phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — văn bản system prompt tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — danh sách bản ghi tin nhắn kèm siêu dữ liệu `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),` và `,c.jsx(n.code,{children:`model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — giới hạn số lượng tin nhắn tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — cờ cắt bắt đầu từ lượt người dùng tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalUsage?: AiTotalUsage`}),` — thống kê tổng token tích lũy của phiên.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};