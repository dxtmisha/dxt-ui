import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/UrlItem - Quản lý URL`}),`
`,c.jsx(t.h1,{id:`lớp-urlitem`,children:`Lớp UrlItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`UrlItem`}),` là một `,c.jsx(t.strong,{children:`Lớp tiện ích isomorphic`}),` để phân tích cú pháp, quản lý và cập nhật URL trong cả môi trường client-side (DOM) và server-side (SSR). Nó bao bọc đối tượng `,c.jsx(t.code,{children:`URL`}),` tiêu chuẩn, cung cấp các thuộc tính getter chỉ đọc sạch sẽ và các phương thức hỗ trợ để thao tác với tham số truy vấn (query parameter).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ isomorphic`}),` — tự động phân giải URL tương đối dựa trên ngữ cảnh runtime (window.location trong trình duyệt, localhost trong quá trình render phía máy chủ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly yêu cầu trong SSR`}),` — cung cấp phương thức `,c.jsx(t.code,{children:`getInstance()`}),` được hỗ trợ bởi `,c.jsx(t.code,{children:`ServerStorage`}),` để giữ cho ngữ cảnh URL được cách ly trong mỗi luồng yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ tham số truy vấn`}),` — cung cấp các phương thức sạch sẽ và có thể chuỗi hóa (chainable) để kiểm tra, truy xuất, thiết lập hoặc xóa các tham số truy vấn mà không cần định dạng chuỗi tìm kiếm thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-bộ-truy-cập-accessors`,children:`Các bộ truy cập (Accessors)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): string`}),` — Trả về chuỗi URL đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get protocol(): string`}),` — Trả về giao thức bao gồm cả dấu hai chấm ở cuối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get username(): string`}),` — Trả về tên người dùng (username).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get password(): string`}),` — Trả về mật khẩu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get host(): string`}),` — Trả về host (tên miền và cổng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hostname(): string`}),` — Trả về tên miền (không bao gồm cổng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get port(): string`}),` — Trả về cổng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get pathname(): string`}),` — Trả về đường dẫn tài nguyên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Trả về chuỗi truy vấn bao gồm cả dấu hỏi chấm ở đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get searchParams(): URLSearchParams`}),` — Trả về đối tượng `,c.jsx(t.code,{children:`URLSearchParams`}),` tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get hash(): string`}),` — Trả về chuỗi hash bao gồm cả dấu thăng ở đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get origin(): string`}),` — Trả về nguồn gốc (origin) của URL (chỉ đọc).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParam(name: string): string | undefined`}),` — Trả về giá trị của tham số truy vấn, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParams(): Record<string, unknown>`}),` — Trả về tất cả các tham số truy vấn dưới dạng một đối tượng với các kiểu đã biến đổi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasParam(name: string): boolean`}),` — Kiểm tra xem tham số truy vấn được chỉ định có tồn tại hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(url?: string | URL | null): this`}),` — Cập nhật giá trị URL (tự động quay về URL cơ sở của runtime một cách an toàn nếu `,c.jsx(t.code,{children:`url`}),` bị bỏ qua hoặc không hợp lệ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParam(name: string, value: string | number | boolean): this`}),` — Thiết lập giá trị của tham số truy vấn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setParams(params: Record<string, unknown>): this`}),` — Thay thế tất cả các tham số truy vấn bằng đối tượng được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deleteParam(name: string): this`}),` — Xóa tham số truy vấn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lỗi phân tích URL được gửi đến `,c.jsx(t.code,{children:`ErrorCenter`}),` dưới dạng `,c.jsx(t.code,{children:`transformation/error`}),`. Thông tin chẩn đoán gồm thao tác, giai đoạn xử lý (`,c.jsx(t.code,{children:`input`}),` hoặc `,c.jsx(t.code,{children:`fallback`}),`) và tên lỗi, không chứa URL gốc hoặc thông báo ngoại lệ. Nếu URL dự phòng của runtime cũng không hợp lệ, `,c.jsx(t.code,{children:`set()`}),` sử dụng `,c.jsx(t.code,{children:`http://localhost/`}),`.`]}),`
`,c.jsx(t.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): UrlItem`}),` — Trả về instance cách ly theo yêu cầu của UrlItem.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Chuyển đổi instance Url thành biểu diễn chuỗi của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): string`}),` — Chuyển đổi instance Url thành biểu diễn chuỗi JSON.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-ssr`,children:`Kiến trúc SSR`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`UrlItem`}),` cung cấp khả năng quản lý instance cách ly theo yêu cầu thông qua `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h3,{id:`quản-lý-instance`,children:`Quản lý Instance`}),`
`,c.jsxs(t.p,{children:[`Bằng cách gọi `,c.jsx(t.code,{children:`UrlItem.getInstance()`}),`, lớp này sẽ truy xuất hoặc khởi tạo một instance được lưu trữ trong `,c.jsx(t.code,{children:`ServerStorage`}),` dưới một khóa duy nhất (`,c.jsx(t.code,{children:`__ui:url-item__`}),`). Kiến trúc này giải quyết hai vấn đề lớn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn luồng trong SSR`}),`: Trong quá trình render phía máy chủ, nhiều yêu cầu máy chủ chạy đồng thời. `,c.jsx(t.code,{children:`ServerStorage`}),` đảm bảo rằng mỗi yêu cầu có ngữ cảnh `,c.jsx(t.code,{children:`UrlItem`}),` cách ly riêng, ngăn chặn việc rò rỉ tham số truy vấn giữa các phiên làm việc của người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sự đơn giản của Singleton trên Client`}),`: Ở phía client, nó hoạt động như một singleton thực sự, cho phép các component đọc và cập nhật các tham số URL toàn cục.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};