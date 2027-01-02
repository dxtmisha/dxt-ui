import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiBase - Lớp cơ sở trừu tượng cho AI Client`}),`
`,c.jsx(t.h1,{id:`lớp-aibase`,children:`Lớp AiBase`}),`
`,c.jsxs(t.p,{children:[`Lớp trừu tượng `,c.jsx(t.code,{children:`AiBase`}),` là `,c.jsx(t.strong,{children:`Nền tảng điều phối dùng chung`}),` cho các AI client trong `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (được kế thừa bởi `,c.jsx(t.code,{children:`AiSingle`}),` đơn yêu cầu và `,c.jsx(t.code,{children:`AiChat`}),` nhiều lượt). Lớp khởi tạo lười và kết nối `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiPrompt`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),` và `,c.jsx(t.code,{children:`AiContents`}),`, đồng thời cung cấp các phương thức bảo vệ để tạo tin nhắn người dùng đa phương thức, nén ảnh có điều kiện và xóa bộ đệm đầu vào.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười các hệ thống con`}),` — chỉ tạo các trình quản lý tùy chọn (`,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`runner`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`contents`}),`) khi được truy cập lần đầu để tối ưu bộ nhớ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vô hiệu hóa mô hình tự động`}),` — liên kết cập nhật `,c.jsx(t.code,{children:`AiConfig`}),` trực tiếp với `,c.jsx(t.code,{children:`AiModel.invalidate(resetClient)`}),` để tự đặt lại client khi đổi API key/nhà cung cấp và tái sử dụng factory khi chỉ đổi tên mô hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lắp ráp tin nhắn đa phương thức`}),` — kết hợp hình ảnh, tệp đính kèm, nội dung văn bản tĩnh và đầu vào động thành đối tượng `,c.jsx(t.code,{children:`ModelMessage`}),` chuẩn của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đọc thống kê không cấp phát thừa`}),` — `,c.jsx(t.code,{children:`getTotalUsage()`}),` và `,c.jsx(t.code,{children:`getLastResult()`}),` trả về giá trị mặc định an toàn ngay cả khi `,c.jsx(t.code,{children:`AiRunner`}),` chưa được khởi tạo.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // thông qua lớp kế thừa
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — tùy chọn cấu hình ban đầu (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-trình-quản-lý--siêu-dữ-liệu`,children:`Truy cập trình quản lý & siêu dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý văn bản ngữ cảnh `,c.jsx(t.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(t.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh & nén `,c.jsx(t.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao kết quả tạo nội dung hoặc phát luồng gần nhất (nếu có).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình phân giải mô hình ngôn ngữ `,c.jsx(t.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(t.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(t.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(t.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của client hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vòng-đời--đặt-lại`,children:`Vòng đời & đặt lại`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ system prompt, hình ảnh, tệp và văn bản tĩnh đã tích lũy nhưng giữ nguyên công cụ và cấu hình client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ-cho-lớp-con`,children:`Phương thức bảo vệ cho lớp con`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Trả về tham số gọi công cụ đã chuẩn hóa khi `,c.jsx(t.code,{children:`AiTools`}),` có cấu hình, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetInput(): this`}),` — Xóa các tệp đính kèm đầu vào theo lượt (`,c.jsx(t.code,{children:`images`}),`, `,c.jsx(t.code,{children:`files`}),`, `,c.jsx(t.code,{children:`contents`}),`) mà không ảnh hưởng đến `,c.jsx(t.code,{children:`prompt`}),` hoặc `,c.jsx(t.code,{children:`tools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressImages(): Promise<void>`}),` — Nén các hình ảnh đã tích lũy khi `,c.jsx(t.code,{children:`AiImages`}),` được khởi tạo và tính năng nén được bật trong `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Tạo tin nhắn `,c.jsx(t.code,{children:`ModelMessage`}),` của người dùng cho Vercel AI SDK kết hợp hình ảnh, tệp, nội dung tĩnh và đầu vào động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-mở-rộng-lớp-con`,children:`Ví dụ mở rộng lớp con`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

class CustomSingleTurnClient extends AiBase {
  async run(input: string = ''): Promise<AiGenerateResult> {
    return this.getRunner().generate(
      () => [this.createUserMessage(input)],
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        onBeforeRequest: () => this.compressImages()
      }
    )
  }
}
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiConfigOptions`}),` — toàn bộ tùy chọn kết nối, thử lại, timeout, nén ảnh, ghi nhật ký và tạo nội dung từ `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — bộ công cụ Vercel AI SDK đăng ký ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — điều kiện dừng hoặc giới hạn số bước vòng lặp công cụ ban đầu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: number`}),` — tổng số token đầu vào tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: number`}),` — tổng số token đầu ra tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalTokens: number`}),` — tổng số token tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requests: number`}),` — số lượng yêu cầu hoàn tất có báo cáo token.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};