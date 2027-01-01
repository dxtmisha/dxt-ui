import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiAbstract - Lớp Cơ sở AI Trừu tượng`}),`
`,c.jsx(n.h1,{id:`lớp-aiabstract`,children:`Lớp AiAbstract`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiAbstract`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Một lớp cơ sở trừu tượng được thiết kế để cung cấp các cơ chế chung cho các tích hợp AI khác nhau. Nó xử lý việc tích lũy lời nhắc (prompt accumulation), lựa chọn mô hình và cung cấp một quy trình làm việc thống nhất để nhận phản hồi từ các nhà cung cấp AI khác nhau.`}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích lũy Lời nhắc`}),` — các cơ chế để thu thập và soạn thảo ngữ cảnh lời nhắc trước khi gửi đến mô hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý Mô hình`}),` — dễ dàng chuyển đổi giữa các mô hình AI khác nhau trong cùng một instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình Thống nhất`}),` — phương thức `,c.jsx(n.code,{children:`generate`}),` chuẩn hóa quy trình nhận phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Hình ảnh & Nội dung`}),` — các phương thức tích hợp để tích lũy hình ảnh và nội dung văn bản bổ sung cho các mô hình đa phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API dạng Chuỗi (Chainable)`}),` — hầu hết các phương thức cấu hình đều hỗ trợ chuỗi lệnh để mang lại trải nghiệm lập trình mượt mà hơn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điểm mở rộng (Hooks)`}),` — các điểm mở rộng rõ ràng (`,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`toImages`}),`, `,c.jsx(n.code,{children:`toContents`}),`) cho các triển khai dịch vụ AI cụ thể (ví dụ: OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Vì `,c.jsx(n.code,{children:`AiAbstract`}),` là một lớp trừu tượng, nó không thể được khởi tạo trực tiếp. Bạn nên sử dụng một triển khai cụ thể (ví dụ: `,c.jsx(n.code,{children:`AiOpenAI`}),` hoặc `,c.jsx(n.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Khóa API cho dịch vụ AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — Mã định danh mô hình ban đầu (ví dụ: 'gpt-4o').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: Record<string, any>`}),` — Đối tượng cấu hình tùy chọn (mặc định `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Ví dụ sử dụng một triển khai cụ thể
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Thêm ngữ cảnh
ai.addPrompt('Bạn là một trợ lý hữu ích.')
  .addContent('Giải thích vật lý lượng tử bằng những thuật ngữ đơn giản.')

// Tạo phản hồi
const response = await ai.generate('Tập trung vào tính lưỡng dụng sóng hạt.')
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImageList`}),` — Trả về danh sách hình ảnh đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): string[]`}),` — Trả về danh sách nội dung bổ sung đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsx(n.p,{children:`Các phương thức trong nhóm này hỗ trợ chuỗi lệnh (chaining).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Đặt hoặc chuyển đổi khóa API. Khởi tạo lại client nếu nó đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Chuyển đổi mô hình hiện tại để tạo phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: Record<string, any>): this`}),` — Đặt hoặc cập nhật đối tượng cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Nối thêm một dòng mới vào bộ đệm prompt liên tục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — Thêm hình ảnh vào danh sách tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Thêm nội dung văn bản vào danh sách tích lũy.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — Phương thức chính để kích hoạt việc tạo phản hồi từ AI. Nó kết hợp lời nhắc đã tích lũy với chuỗi văn bản được cung cấp, sau đó gọi triển khai cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — Xóa danh sách hình ảnh đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Xóa danh sách nội dung đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Xóa tiền tố lời nhắc cố định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-trừu-tượng-để-triển-khai`,children:`Các phương thức trừu tượng (Để triển khai)`}),`
`,c.jsxs(n.p,{children:[`Khi kế thừa `,c.jsx(n.code,{children:`AiAbstract`}),`, bạn phải triển khai các phương thức protected sau:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Xử lý khởi tạo client, xác thực và thiết lập phương thức truyền tải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): void`}),` — Logic để chuyển đổi các hình ảnh đã tích lũy sang định dạng cụ thể của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): void`}),` — Logic để chuyển đổi các nội dung đã tích lũy sang định dạng cụ thể của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Logic cốt lõi để gọi mô hình AI cụ thể và trả về kết quả dưới dạng văn bản.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`Một mảng các đối tượng `,c.jsx(n.code,{children:`AiImageItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Đại diện cho một hình ảnh ở định dạng base64.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — Kiểu MIME của hình ảnh (ví dụ: 'image/png').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — Dữ liệu hình ảnh được mã hóa base64.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};