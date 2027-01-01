import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiAbstract - Lớp Cơ sở AI Trừu tượng`}),`
`,c.jsx(t.h1,{id:`lớp-aiabstract`,children:`Lớp AiAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiAbstract`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Một lớp cơ sở trừu tượng được thiết kế để cung cấp các cơ chế chung cho các tích hợp AI khác nhau. Nó xử lý việc tích lũy lời nhắc (prompt accumulation), lựa chọn mô hình và cung cấp một quy trình làm việc thống nhất để nhận phản hồi từ các nhà cung cấp AI khác nhau.`}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích lũy Lời nhắc`}),` — các cơ chế để thu thập và soạn thảo ngữ cảnh lời nhắc trước khi gửi đến mô hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý Mô hình`}),` — dễ dàng chuyển đổi giữa các mô hình AI khác nhau trong cùng một instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình Thống nhất`}),` — phương thức `,c.jsx(t.code,{children:`generate`}),` chuẩn hóa quy trình nhận phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Hình ảnh & Nội dung`}),` — các phương thức tích hợp để tích lũy hình ảnh và nội dung văn bản bổ sung cho các mô hình đa phương thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API dạng Chuỗi (Chainable)`}),` — hầu hết các phương thức cấu hình đều hỗ trợ chuỗi lệnh để mang lại trải nghiệm lập trình mượt mà hơn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm mở rộng (Hooks)`}),` — các điểm mở rộng rõ ràng (`,c.jsx(t.code,{children:`init`}),`, `,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`toImages`}),`, `,c.jsx(t.code,{children:`toContents`}),`) cho các triển khai dịch vụ AI cụ thể (ví dụ: OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Vì `,c.jsx(t.code,{children:`AiAbstract`}),` là một lớp trừu tượng, nó không thể được khởi tạo trực tiếp. Bạn nên sử dụng một triển khai cụ thể (ví dụ: `,c.jsx(t.code,{children:`AiOpenAI`}),` hoặc `,c.jsx(t.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — Khóa API cho dịch vụ AI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — Mã định danh mô hình ban đầu (ví dụ: 'gpt-4o').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: Record<string, any>`}),` — Đối tượng cấu hình tùy chọn (mặc định `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Ví dụ sử dụng một triển khai cụ thể
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Thêm ngữ cảnh
ai.addPrompt('Bạn là một trợ lý hữu ích.')
  .addContent('Giải thích vật lý lượng tử bằng những thuật ngữ đơn giản.')

// Tạo phản hồi
const response = await ai.generate('Tập trung vào tính lưỡng dụng sóng hạt.')
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImageList`}),` — Trả về danh sách hình ảnh đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): string[]`}),` — Trả về danh sách nội dung bổ sung đã tích lũy.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsx(t.p,{children:`Các phương thức trong nhóm này hỗ trợ chuỗi lệnh (chaining).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Đặt hoặc chuyển đổi khóa API. Khởi tạo lại client nếu nó đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Chuyển đổi mô hình hiện tại để tạo phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config: Record<string, any>): this`}),` — Đặt hoặc cập nhật đối tượng cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Nối thêm một dòng mới vào bộ đệm prompt liên tục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — Thêm hình ảnh vào danh sách tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Thêm nội dung văn bản vào danh sách tích lũy.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — Phương thức chính để kích hoạt việc tạo phản hồi từ AI. Nó kết hợp lời nhắc đã tích lũy với chuỗi văn bản được cung cấp, sau đó gọi triển khai cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — Xóa danh sách hình ảnh đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Xóa danh sách nội dung đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Xóa tiền tố lời nhắc cố định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-trừu-tượng-để-triển-khai`,children:`Các phương thức trừu tượng (Để triển khai)`}),`
`,c.jsxs(t.p,{children:[`Khi kế thừa `,c.jsx(t.code,{children:`AiAbstract`}),`, bạn phải triển khai các phương thức protected sau:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Xử lý khởi tạo client, xác thực và thiết lập phương thức truyền tải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): void`}),` — Logic để chuyển đổi các hình ảnh đã tích lũy sang định dạng cụ thể của nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): void`}),` — Logic để chuyển đổi các nội dung đã tích lũy sang định dạng cụ thể của nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Logic cốt lõi để gọi mô hình AI cụ thể và trả về kết quả dưới dạng văn bản.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`Một mảng các đối tượng `,c.jsx(t.code,{children:`AiImageItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Đại diện cho một hình ảnh ở định dạng base64.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — Kiểu MIME của hình ảnh (ví dụ: 'image/png').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — Dữ liệu hình ảnh được mã hóa base64.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};