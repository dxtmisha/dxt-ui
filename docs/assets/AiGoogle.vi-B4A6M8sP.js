import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiGoogle - Google Gemini AI tự động cấu hình`}),`
`,c.jsx(t.h1,{id:`lớp-aigoogle`,children:`Lớp AiGoogle`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`AiGoogle`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Một triển khai cấp cao về tích hợp Google Gemini AI. Lớp `,c.jsx(t.code,{children:`AiGoogle`}),` mở rộng từ `,c.jsx(t.code,{children:`AiGoogleLite`}),` và tự động khởi tạo với mã API và ID mô hình được chỉ định trong các tệp cấu hình của dự án.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo không cần cấu hình`}),` — tự động tải thông tin xác thực API và cài đặt mô hình từ môi trường dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sức mạnh từ Gemini`}),` — cung cấp quyền truy cập vào các mô hình tạo nảy tiên tiến nhất của Google.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Độ tin cậy được kế thừa`}),` — bao gồm tất cả các tính năng của `,c.jsx(t.code,{children:`AiGoogleLite`}),`, chẳng hạn như hỗ trợ đa phương thức (văn bản + hình ảnh) và tích lũy các lời nhắc phức tạp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy trình đơn giản hóa`}),` — lý tưởng để sử dụng trong công cụ tài liệu của dự án khi không cần cấu hình thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khác với `,c.jsx(t.code,{children:`AiGoogleLite`}),`, lớp `,c.jsx(t.code,{children:`AiGoogle`}),` không yêu cầu tham số hàm khởi tạo vì nó lấy các cài đặt từ `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogle()

// Tùy chọn thay đổi mô hình nếu cần
ai.setModel('gemini-1.5-pro')

// Tạo phản hồi
const response = await ai.generate('Tạo một mô tả ngắn gọn về dự án.')
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tạo-generation`,children:`Tạo (Generation)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Kế thừa) Kết hợp ngữ cảnh đã tích lũy và thực hiện yêu cầu tạo AI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Kế thừa) Cập nhật mã API và khởi tạo lại ứng dụng khách nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Kế thừa) Chuyển đổi mô hình hoạt động.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng Ngữ cảnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Kế thừa) Thêm tiền tố văn bản cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Kế thừa) Thêm một phần văn bản vào lời nhắc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — (Kế thừa) Thêm một hình ảnh (base64) vào yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Kế thừa) Xóa tiền tố cố định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Kế thừa) Xóa các phần văn bản đã tích lũy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — (Kế thừa) Xóa các hình ảnh đã tích lũy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Đại diện cho một hình ảnh cho các yêu cầu đa phương thức.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — loại MIME của hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — dữ liệu hình ảnh ở định dạng base64.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`Một mảng các `,c.jsx(t.code,{children:`AiImageItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};