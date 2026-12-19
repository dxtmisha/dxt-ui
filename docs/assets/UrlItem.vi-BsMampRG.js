import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/UrlItem - Quản lý URL`}),`
`,c.jsx(n.h1,{id:`lớp-urlitem`,children:`Lớp UrlItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`UrlItem`}),` là một `,c.jsx(n.strong,{children:`Lớp tiện ích isomorphic`}),` để phân tích cú pháp, quản lý và cập nhật URL trong cả môi trường client-side (DOM) và server-side (SSR). Nó bao bọc đối tượng `,c.jsx(n.code,{children:`URL`}),` tiêu chuẩn, cung cấp các thuộc tính getter chỉ đọc sạch sẽ và các phương thức hỗ trợ để thao tác với tham số truy vấn (query parameter).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ isomorphic`}),` — tự động phân giải URL tương đối dựa trên ngữ cảnh runtime (window.location trong trình duyệt, localhost trong quá trình render phía máy chủ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly yêu cầu trong SSR`}),` — cung cấp phương thức `,c.jsx(n.code,{children:`getInstance()`}),` được hỗ trợ bởi `,c.jsx(n.code,{children:`ServerStorage`}),` để giữ cho ngữ cảnh URL được cách ly trong mỗi luồng yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ tham số truy vấn`}),` — cung cấp các phương thức sạch sẽ và có thể chuỗi hóa (chainable) để kiểm tra, truy xuất, thiết lập hoặc xóa các tham số truy vấn mà không cần định dạng chuỗi tìm kiếm thủ công.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-bộ-truy-cập-accessors`,children:`Các bộ truy cập (Accessors)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): string`}),` — Trả về chuỗi URL đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get protocol(): string`}),` — Trả về giao thức bao gồm cả dấu hai chấm ở cuối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get username(): string`}),` — Trả về tên người dùng (username).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get password(): string`}),` — Trả về mật khẩu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get host(): string`}),` — Trả về host (tên miền và cổng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hostname(): string`}),` — Trả về tên miền (không bao gồm cổng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get port(): string`}),` — Trả về cổng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get pathname(): string`}),` — Trả về đường dẫn tài nguyên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Trả về chuỗi truy vấn bao gồm cả dấu hỏi chấm ở đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get searchParams(): URLSearchParams`}),` — Trả về đối tượng `,c.jsx(n.code,{children:`URLSearchParams`}),` tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get hash(): string`}),` — Trả về chuỗi hash bao gồm cả dấu thăng ở đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get origin(): string`}),` — Trả về nguồn gốc (origin) của URL (chỉ đọc).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParam(name: string): string | undefined`}),` — Trả về giá trị của tham số truy vấn, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParams(): Record<string, unknown>`}),` — Trả về tất cả các tham số truy vấn dưới dạng một đối tượng với các kiểu đã biến đổi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasParam(name: string): boolean`}),` — Kiểm tra xem tham số truy vấn được chỉ định có tồn tại hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(url?: string | URL | null): this`}),` — Cập nhật giá trị URL (tự động quay về URL cơ sở của runtime một cách an toàn nếu `,c.jsx(n.code,{children:`url`}),` bị bỏ qua hoặc không hợp lệ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Thiết lập giá trị của tham số truy vấn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Thay thế tất cả các tham số truy vấn bằng đối tượng được chỉ định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deleteParam(name: string): this`}),` — Xóa tham số truy vấn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lỗi phân tích URL được gửi đến `,c.jsx(n.code,{children:`ErrorCenter`}),` dưới dạng `,c.jsx(n.code,{children:`transformation/error`}),`. Thông tin chẩn đoán gồm thao tác, giai đoạn xử lý (`,c.jsx(n.code,{children:`input`}),` hoặc `,c.jsx(n.code,{children:`fallback`}),`) và tên lỗi, không chứa URL gốc hoặc thông báo ngoại lệ. Nếu URL dự phòng của runtime cũng không hợp lệ, `,c.jsx(n.code,{children:`set()`}),` sử dụng `,c.jsx(n.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(n.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): UrlItem`}),` — Trả về instance cách ly theo yêu cầu của UrlItem.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toString(): string`}),` — Chuyển đổi instance Url thành biểu diễn chuỗi của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): string`}),` — Chuyển đổi instance Url thành biểu diễn chuỗi JSON.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-ssr`,children:`Kiến trúc SSR`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`UrlItem`}),` cung cấp khả năng quản lý instance cách ly theo yêu cầu thông qua `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h3,{id:`quản-lý-instance`,children:`Quản lý Instance`}),`
`,c.jsxs(n.p,{children:[`Bằng cách gọi `,c.jsx(n.code,{children:`UrlItem.getInstance()`}),`, lớp này sẽ truy xuất hoặc khởi tạo một instance được lưu trữ trong `,c.jsx(n.code,{children:`ServerStorage`}),` dưới một khóa duy nhất (`,c.jsx(n.code,{children:`__ui:url-item__`}),`). Kiến trúc này giải quyết hai vấn đề lớn:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn luồng trong SSR`}),`: Trong quá trình render phía máy chủ, nhiều yêu cầu máy chủ chạy đồng thời. `,c.jsx(n.code,{children:`ServerStorage`}),` đảm bảo rằng mỗi yêu cầu có ngữ cảnh `,c.jsx(n.code,{children:`UrlItem`}),` cách ly riêng, ngăn chặn việc rò rỉ tham số truy vấn giữa các phiên làm việc của người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sự đơn giản của Singleton trên Client`}),`: Ở phía client, nó hoạt động như một singleton thực sự, cho phép các component đọc và cập nhật các tham số URL toàn cục.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};