import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/AiGoogle - Google Gemini AI tự động cấu hình`}),`
`,c.jsx(n.h1,{id:`lớp-aigoogle`,children:`Lớp AiGoogle`}),`
`,c.jsxs(n.p,{children:[`Một triển khai cấp cao về tích hợp Google Gemini AI. Lớp `,c.jsx(n.code,{children:`AiGoogle`}),` mở rộng từ `,c.jsx(n.code,{children:`AiGoogleLite`}),` và tự động khởi tạo với mã API và ID mô hình được chỉ định trong các tệp cấu hình của dự án.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo không cần cấu hình`}),` — tự động tải thông tin xác thực API và cài đặt mô hình từ môi trường dự án.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sức mạnh từ Gemini`}),` — cung cấp quyền truy cập vào các mô hình tạo nảy tiên tiến nhất của Google.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độ tin cậy được kế thừa`}),` — bao gồm tất cả các tính năng của `,c.jsx(n.code,{children:`AiGoogleLite`}),`, chẳng hạn như hỗ trợ đa phương thức (văn bản + hình ảnh) và tích lũy các lời nhắc phức tạp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy trình đơn giản hóa`}),` — lý tưởng để sử dụng trong công cụ tài liệu của dự án khi không cần cấu hình thủ công.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khác với `,c.jsx(n.code,{children:`AiGoogleLite`}),`, lớp `,c.jsx(n.code,{children:`AiGoogle`}),` không yêu cầu tham số hàm khởi tạo vì nó lấy các cài đặt từ `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiGoogle } from '@dxtmisha/scripts'

const ai = new AiGoogle()

// Tùy chọn thay đổi mô hình nếu cần
ai.setModel('gemini-1.5-pro')

// Tạo phản hồi
const response = await ai.generate('Tạo một mô tả ngắn gọn về dự án.')
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tạo-generation`,children:`Tạo (Generation)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Kế thừa) Kết hợp ngữ cảnh đã tích lũy và thực hiện yêu cầu tạo AI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Kế thừa) Cập nhật mã API và khởi tạo lại ứng dụng khách nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Kế thừa) Chuyển đổi mô hình hoạt động.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xây-dựng-ngữ-cảnh`,children:`Xây dựng Ngữ cảnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Kế thừa) Thêm tiền tố văn bản cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Kế thừa) Thêm một phần văn bản vào lời nhắc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — (Kế thừa) Thêm một hình ảnh (base64) vào yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Kế thừa) Xóa tiền tố cố định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Kế thừa) Xóa các phần văn bản đã tích lũy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — (Kế thừa) Xóa các hình ảnh đã tích lũy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Đại diện cho một hình ảnh cho các yêu cầu đa phương thức.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — loại MIME của hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — dữ liệu hình ảnh ở định dạng base64.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`Một mảng các `,c.jsx(n.code,{children:`AiImageItem`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};