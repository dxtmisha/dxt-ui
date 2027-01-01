import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiErrorItem - Đối tượng lỗi`}),`
`,c.jsx(n.h1,{id:`lớp-apierroritem`,children:`Lớp ApiErrorItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ApiErrorItem`}),` là một `,c.jsx(n.strong,{children:`vỏ bọc dữ liệu cho các phản hồi lỗi API`}),`. Nó đóng gói ngữ cảnh yêu cầu (phương thức, phản hồi) và các tiêu chí lỗi đã xác định từ bộ lưu trữ, cung cấp một giao diện thống nhất để trích xuất chi tiết lỗi.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đóng gói dữ liệu`}),` — lưu trữ ngữ cảnh đầy đủ của một lỗi API, bao gồm cả đối tượng `,c.jsx(n.code,{children:`Response`}),` thô từ Fetch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất thống nhất`}),` — cung cấp khả năng truy cập nhất quán vào mã lỗi và thông báo bất kể chúng đến từ thân phản hồi hay các tiêu chí lưu trữ được xác định trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thông báo động`}),` — giải quyết các thông báo lỗi bằng cách sử dụng chuỗi tĩnh hoặc các hàm tạo thông báo động dựa trên phản hồi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-truy-cập-accessors`,children:`Các phương thức truy cập (Accessors)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMethod(): ApiMethodItem`}),` — Trả về phương thức HTTP được sử dụng cho yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getResponse(): Response`}),` — Trả về đối tượng phản hồi Fetch thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Trả về tiêu chí lỗi đã xác định từ bộ lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): number`}),` — Trả về mã trạng thái HTTP.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trích-xuất-dữ-liệu`,children:`Trích xuất dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string | number | undefined`}),` — Lấy mã lỗi từ tiêu chí lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Giải quyết thông báo lỗi (kiểm tra tiêu chí lưu trữ hoặc quay lại mặc định của phản hồi).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiErrorItem`}),` thường được tạo bởi factory `,c.jsx(n.code,{children:`ApiError.getItem()`}),`. Nó phục vụ như là sản phẩm cuối cùng của giai đoạn phân tích lỗi, sẵn sàng để được sử dụng bởi các thành phần UI hoặc dịch vụ ghi log.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};