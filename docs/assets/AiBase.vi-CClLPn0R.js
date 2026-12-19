import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiBase - Lớp cơ sở trừu tượng cho AI Client`}),`
`,c.jsx(n.h1,{id:`lớp-aibase`,children:`Lớp AiBase`}),`
`,c.jsxs(n.p,{children:[`Lớp trừu tượng `,c.jsx(n.code,{children:`AiBase`}),` là `,c.jsx(n.strong,{children:`Nền tảng điều phối dùng chung`}),` cho các AI client trong `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (được kế thừa bởi `,c.jsx(n.code,{children:`AiSingle`}),` đơn yêu cầu và `,c.jsx(n.code,{children:`AiChat`}),` nhiều lượt). Lớp khởi tạo lười và kết nối `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiPrompt`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),` và `,c.jsx(n.code,{children:`AiContents`}),`, đồng thời cung cấp các phương thức bảo vệ để tạo tin nhắn người dùng đa phương thức, nén ảnh có điều kiện và xóa bộ đệm đầu vào.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười các hệ thống con`}),` — chỉ tạo các trình quản lý tùy chọn (`,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`runner`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`contents`}),`) khi được truy cập lần đầu để tối ưu bộ nhớ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vô hiệu hóa mô hình tự động`}),` — liên kết cập nhật `,c.jsx(n.code,{children:`AiConfig`}),` trực tiếp với `,c.jsx(n.code,{children:`AiModel.invalidate(resetClient)`}),` để tự đặt lại client khi đổi API key/nhà cung cấp và tái sử dụng factory khi chỉ đổi tên mô hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lắp ráp tin nhắn đa phương thức`}),` — kết hợp hình ảnh, tệp đính kèm, nội dung văn bản tĩnh và đầu vào động thành đối tượng `,c.jsx(n.code,{children:`ModelMessage`}),` chuẩn của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đọc thống kê không cấp phát thừa`}),` — `,c.jsx(n.code,{children:`getTotalUsage()`}),` và `,c.jsx(n.code,{children:`getLastResult()`}),` trả về giá trị mặc định an toàn ngay cả khi `,c.jsx(n.code,{children:`AiRunner`}),` chưa được khởi tạo.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiBase(config?: AiBaseConfigOptions) // thông qua lớp kế thừa
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — tùy chọn cấu hình ban đầu (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-trình-quản-lý--siêu-dữ-liệu`,children:`Truy cập trình quản lý & siêu dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Khởi tạo lười và trả về trình quản lý văn bản ngữ cảnh `,c.jsx(n.code,{children:`AiContents`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Khởi tạo lười và trả về trình quản lý tệp đính kèm `,c.jsx(n.code,{children:`AiFiles`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Khởi tạo lười và trả về trình quản lý hình ảnh & nén `,c.jsx(n.code,{children:`AiImages`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Trả về bản sao kết quả tạo nội dung hoặc phát luồng gần nhất (nếu có).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Khởi tạo lười và trả về trình ghi nhật ký chẩn đoán `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Khởi tạo lười và trả về trình phân giải mô hình ngôn ngữ `,c.jsx(n.code,{children:`AiModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Khởi tạo lười và trả về trình quản lý system prompt `,c.jsx(n.code,{children:`AiPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Khởi tạo lười và trả về bộ thực thi `,c.jsx(n.code,{children:`AiRunner`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Khởi tạo lười và trả về trình quản lý công cụ `,c.jsx(n.code,{children:`AiTools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Trả về thống kê tổng token tích lũy của client hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời--đặt-lại`,children:`Vòng đời & đặt lại`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ system prompt, hình ảnh, tệp và văn bản tĩnh đã tích lũy nhưng giữ nguyên công cụ và cấu hình client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Đặt lại thống kê tổng token tích lũy về không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-bảo-vệ-cho-lớp-con`,children:`Phương thức bảo vệ cho lớp con`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolParams(): AiToolCallParams | undefined`}),` — Trả về tham số gọi công cụ đã chuẩn hóa khi `,c.jsx(n.code,{children:`AiTools`}),` có cấu hình, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetInput(): this`}),` — Xóa các tệp đính kèm đầu vào theo lượt (`,c.jsx(n.code,{children:`images`}),`, `,c.jsx(n.code,{children:`files`}),`, `,c.jsx(n.code,{children:`contents`}),`) mà không ảnh hưởng đến `,c.jsx(n.code,{children:`prompt`}),` hoặc `,c.jsx(n.code,{children:`tools`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressImages(): Promise<void>`}),` — Nén các hình ảnh đã tích lũy khi `,c.jsx(n.code,{children:`AiImages`}),` được khởi tạo và tính năng nén được bật trong `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createUserMessage(contents?: string): ModelMessage`}),` — Tạo tin nhắn `,c.jsx(n.code,{children:`ModelMessage`}),` của người dùng cho Vercel AI SDK kết hợp hình ảnh, tệp, nội dung tĩnh và đầu vào động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-mở-rộng-lớp-con`,children:`Ví dụ mở rộng lớp con`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiBase, type AiGenerateResult } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiConfigOptions`}),` — toàn bộ tùy chọn kết nối, thử lại, timeout, nén ảnh, ghi nhật ký và tạo nội dung từ `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — bộ công cụ Vercel AI SDK đăng ký ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — điều kiện dừng hoặc giới hạn số bước vòng lặp công cụ ban đầu.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aitotalusage`,children:`AiTotalUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: number`}),` — tổng số token đầu vào tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: number`}),` — tổng số token đầu ra tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalTokens: number`}),` — tổng số token tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requests: number`}),` — số lượng yêu cầu hoàn tất có báo cáo token.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};