import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiStatus - Quản lý trạng thái API`}),`
`,c.jsx(t.h1,{id:`lớp-apistatus`,children:`Lớp ApiStatus`}),`
`,c.jsx(t.p,{children:`Một lớp chuyên dụng để theo dõi và quản lý trạng thái của một yêu cầu API. Nó lưu trữ an toàn trạng thái HTTP hiện tại, thông điệp lỗi và nội dung phản hồi đã được phân tích cú pháp, cho phép các ứng dụng phản ứng với những thay đổi trong thời gian thực bằng cách sử dụng các trừu tượng trạng thái.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiStatus`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để theo dõi trạng thái yêu cầu. Trong hầu hết các trường hợp, bạn nên tương tác với trạng thái yêu cầu thông qua thuộc tính `,c.jsx(t.code,{children:`status`}),` của kết quả `,c.jsx(t.code,{children:`ApiInstance`}),` hoặc luồng thực thi `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái tập trung`}),` — lưu giữ mọi thứ liên quan đến kết quả của một cuộc gọi API: trạng thái HTTP, văn bản tùy chỉnh, dữ liệu phản hồi thô và các thông điệp được tạo ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — các phương thức thiết lập (setters) trả về `,c.jsx(t.code,{children:`this`}),`, cho phép xâu chuỗi nhiều thay đổi trạng thái một cách thanh lịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động trích xuất thông điệp`}),` — cố gắng phân tích và lấy các trường `,c.jsx(t.code,{children:`message`}),` có thể đọc được trực tiếp từ các phản hồi có cấu trúc của máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse<T = unknown>(): T | undefined`}),` — Trả về dữ liệu thô từ yêu cầu thành công cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string`}),` — Trả về thông điệp máy chủ được lấy từ phản hồi thành công hoặc thông điệp được thiết lập thủ công.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ApiStatusItem | undefined`}),` — Trả về đối tượng dữ liệu trạng thái đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | undefined`}),` — Trả về mã trạng thái thực thi từ phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number | undefined`}),` — Trả về mã trạng thái HTTP (ví dụ: `,c.jsx(t.code,{children:`200`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusText(): string | undefined`}),` — Trả về văn bản trạng thái (ví dụ: `,c.jsx(t.code,{children:`"OK"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatusType(): ApiStatusType | undefined`}),` — Trả về loại xác thực trạng thái cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): string | undefined`}),` — Trả về thông điệp lỗi đã ghi lại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(data: ApiStatusItem): this`}),` — Thiết lập nhiều trường trạng thái cùng một lúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status?: number, statusText?: string): this`}),` — Thiết lập mã và văn bản trạng thái HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setError(error?: string): this`}),` — Ghi lại một chuỗi thông điệp lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastCode(code?: string): this`}),` — Thiết lập mã thực thi cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastResponse(response?: unknown): this`}),` — Ghi lại phản hồi máy chủ và trích xuất siêu dữ liệu liên quan (`,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`status`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastStatus(status?: ApiStatusType): this`}),` — Thiết lập loại trạng thái API tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLastMessage(message?: string): this`}),` — Ghi lại một thông điệp một cách rõ ràng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại tất cả dữ liệu trạng thái.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apistatusitem`,children:c.jsx(t.code,{children:`ApiStatusItem`})}),`
`,c.jsx(t.p,{children:`Một đại diện đầy đủ của trạng thái yêu cầu.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — Mã trạng thái HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — Văn bản trạng thái HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — Thông điệp lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — Dữ liệu phản hồi thô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — Danh mục xác thực.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastCode?: string`}),` — Mã phản hồi cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — Thông điệp hiển thị đã trích xuất.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};