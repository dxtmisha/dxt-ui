import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiErrorItem - Đối tượng lỗi`}),`
`,c.jsx(t.h1,{id:`lớp-apierroritem`,children:`Lớp ApiErrorItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ApiErrorItem`}),` là một `,c.jsx(t.strong,{children:`vỏ bọc dữ liệu cho các phản hồi lỗi API`}),`. Nó đóng gói ngữ cảnh yêu cầu (phương thức, phản hồi) và các tiêu chí lỗi đã xác định từ bộ lưu trữ, cung cấp một giao diện thống nhất để trích xuất chi tiết lỗi.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đóng gói dữ liệu`}),` — lưu trữ ngữ cảnh đầy đủ của một lỗi API, bao gồm cả đối tượng `,c.jsx(t.code,{children:`Response`}),` thô từ Fetch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất thống nhất`}),` — cung cấp khả năng truy cập nhất quán vào mã lỗi và thông báo bất kể chúng đến từ thân phản hồi hay các tiêu chí lưu trữ được xác định trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thông báo động`}),` — giải quyết các thông báo lỗi bằng cách sử dụng chuỗi tĩnh hoặc các hàm tạo thông báo động dựa trên phản hồi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-truy-cập-accessors`,children:`Các phương thức truy cập (Accessors)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMethod(): ApiMethodItem`}),` — Trả về phương thức HTTP được sử dụng cho yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): Response`}),` — Trả về đối tượng phản hồi Fetch thô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getError(): ApiErrorStorageItem | undefined`}),` — Trả về tiêu chí lỗi đã xác định từ bộ lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): number`}),` — Trả về mã trạng thái HTTP.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trích-xuất-dữ-liệu`,children:`Trích xuất dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string | number | undefined`}),` — Lấy mã lỗi từ tiêu chí lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Giải quyết thông báo lỗi (kiểm tra tiêu chí lưu trữ hoặc quay lại mặc định của phản hồi).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc`,children:`Kiến trúc`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiErrorItem`}),` thường được tạo bởi factory `,c.jsx(t.code,{children:`ApiError.getItem()`}),`. Nó phục vụ như là sản phẩm cuối cùng của giai đoạn phân tích lỗi, sẵn sàng để được sử dụng bởi các thành phần UI hoặc dịch vụ ghi log.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};