import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiStatus - Quản lý trạng thái API`}),`
`,c.jsx(n.h1,{id:`lớp-apistatus`,children:`Lớp ApiStatus`}),`
`,c.jsx(n.p,{children:`Một lớp chuyên dụng để theo dõi và quản lý trạng thái của một yêu cầu API. Nó lưu trữ an toàn trạng thái HTTP hiện tại, thông điệp lỗi và nội dung phản hồi đã được phân tích cú pháp, cho phép các ứng dụng phản ứng với những thay đổi trong thời gian thực bằng cách sử dụng các trừu tượng trạng thái.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiStatus`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để theo dõi trạng thái yêu cầu. Trong hầu hết các trường hợp, bạn nên tương tác với trạng thái yêu cầu thông qua thuộc tính `,c.jsx(n.code,{children:`status`}),` của kết quả `,c.jsx(n.code,{children:`ApiInstance`}),` hoặc luồng thực thi `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái tập trung`}),` — lưu giữ mọi thứ liên quan đến kết quả của một cuộc gọi API: trạng thái HTTP, văn bản tùy chỉnh, dữ liệu phản hồi thô và các thông điệp được tạo ra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — các phương thức thiết lập (setters) trả về `,c.jsx(n.code,{children:`this`}),`, cho phép xâu chuỗi nhiều thay đổi trạng thái một cách thanh lịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động trích xuất thông điệp`}),` — cố gắng phân tích và lấy các trường `,c.jsx(n.code,{children:`message`}),` có thể đọc được trực tiếp từ các phản hồi có cấu trúc của máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Trả về dữ liệu thô từ yêu cầu thành công cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string`}),` — Trả về thông điệp máy chủ được lấy từ phản hồi thành công hoặc thông điệp được thiết lập thủ công.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ApiStatusItem | undefined`}),` — Trả về đối tượng dữ liệu trạng thái đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | undefined`}),` — Trả về mã trạng thái thực thi từ phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number | undefined`}),` — Trả về mã trạng thái HTTP (ví dụ: `,c.jsx(n.code,{children:`200`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusText(): string | undefined`}),` — Trả về văn bản trạng thái (ví dụ: `,c.jsx(n.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Trả về loại xác thực trạng thái cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): string | undefined`}),` — Trả về thông điệp lỗi đã ghi lại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(data: ApiStatusItem): this`}),` — Thiết lập nhiều trường trạng thái cùng một lúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Thiết lập mã và văn bản trạng thái HTTP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setError(error?: string): this`}),` — Ghi lại một chuỗi thông điệp lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastCode(code?: string): this`}),` — Thiết lập mã thực thi cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastResponse(response?: unknown): this`}),` — Ghi lại phản hồi máy chủ và trích xuất siêu dữ liệu liên quan (`,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`status`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Thiết lập loại trạng thái API tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLastMessage(message?: string): this`}),` — Ghi lại một thông điệp một cách rõ ràng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại tất cả dữ liệu trạng thái.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apistatusitem`,children:c.jsx(n.code,{children:`ApiStatusItem`})}),`
`,c.jsx(n.p,{children:`Một đại diện đầy đủ của trạng thái yêu cầu.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: number`}),` — Mã trạng thái HTTP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`statusText?: string`}),` — Văn bản trạng thái HTTP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: string`}),` — Thông điệp lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastResponse?: any`}),` — Dữ liệu phản hồi thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastStatus?: ApiStatusType`}),` — Danh mục xác thực.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastCode?: string`}),` — Mã phản hồi cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lastMessage?: string`}),` — Thông điệp hiển thị đã trích xuất.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};