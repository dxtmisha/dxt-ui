import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/AiGoogleLite - Tích hợp Google Gemini AI`}),`
`,c.jsx(n.h1,{id:`lớp-aigooglelite`,children:`Lớp AiGoogleLite`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`AiGoogleLite`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Một triển khai cụ thể của lớp `,c.jsx(n.code,{children:`AiAbstract`}),` cho Google Gemini AI (thông qua ứng dụng khách `,c.jsx(n.code,{children:`GoogleGenAI`}),`). Lớp này cung cấp một cách tinh gọn để tương tác với các mô hình Gemini, xử lý xác thực, tích lũy ngữ cảnh và tạo nội dung.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Google Gemini`}),` — kết nối liền mạch với các mô hình AI tạo nảy của Google.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Đa phương thức`}),` — hỗ trợ cả đầu vào văn bản và hình ảnh cho các yêu cầu tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích lũy Ngữ cảnh`}),` — kế thừa cơ chế mạnh mẽ để xây dựng các lời nhắc phức tạp, bao gồm hình ảnh và văn bản nhiều phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình Thống nhất`}),` — cung cấp một giao diện nhất quán để lựa chọn mô hình và tạo, trừu tượng hóa các chi tiết cấp thấp của ứng dụng khách.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo `,c.jsx(n.code,{children:`AiGoogleLite`}),` bằng cách cung cấp mã API của bạn và ID mô hình mục tiêu.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — mã API Google AI của bạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — ID của mô hình Gemini sẽ sử dụng (ví dụ: `,c.jsx(n.code,{children:`'gemini-1.5-flash'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Thiết lập tiền tố lời nhắc hệ thống tùy chọn
ai.addPrompt('Bạn là một người viết tài liệu kỹ thuật.')

// Tạo phản hồi
const response = await ai.generate('Giải thích về lớp AiGoogleLite.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tạo-generation`,children:`Tạo (Generation)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — điểm khởi đầu chính để tương tác với AI. Nó kết hợp tất cả ngữ cảnh đã tích lũy (tiền tố, hình ảnh, các phần văn bản) và thực hiện yêu cầu.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — cập nhật mã API và khởi tạo lại ứng dụng khách nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — chuyển đổi mô hình hoạt động cho các yêu cầu tiếp theo.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng Ngữ cảnh`}),`
`,c.jsxs(n.p,{children:[`Các phương thức này cho phép bạn tích lũy dữ liệu trước khi gọi `,c.jsx(n.code,{children:`generate()`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — thêm tiền tố văn bản cố định (hữu ích cho các hướng dẫn hệ thống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — thêm một phần văn bản vào lời nhắc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — thêm một hình ảnh (base64) vào yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — xóa tiền tố cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — xóa tất cả các phần văn bản đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — xóa tất cả các hình ảnh đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): string[]`}),` — trả về danh sách các phần văn bản đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImageList`}),` — trả về danh sách các hình ảnh đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Đại diện cho một hình ảnh cho các yêu cầu đa phương thức.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — loại MIME của hình ảnh (ví dụ: `,c.jsx(n.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — dữ liệu hình ảnh ở định dạng base64.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`Một mảng các `,c.jsx(n.code,{children:`AiImageItem`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};