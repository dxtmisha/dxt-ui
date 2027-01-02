import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiHydration - Giảm tải dữ liệu API`}),`
`,c.jsx(t.h1,{id:`lớp-apihydration`,children:`Lớp ApiHydration`}),`
`,c.jsx(t.p,{children:`Một lớp để thu thập dữ liệu API cho việc "hydrat hóa" (hydration) phía máy khách trong quá trình SSR (Server-Side Rendering). Nó cho phép máy chủ ghi lại các phản hồi API trong lần render đầu tiên và chuyển chúng đến máy khách, ngăn chặn các yêu cầu mạng dư thừa khi ứng dụng khởi tạo trong trình duyệt.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHydration`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý dữ liệu SSR. Trong hầu hết các trường hợp, bạn nên tương tác với việc hydrat hóa thông qua đối tượng `,c.jsx(t.code,{children:`Api`}),` toàn cục bằng các phương thức như `,c.jsx(t.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa SSR`}),` — giảm số lượng yêu cầu sau khi tải trang bằng cách sử dụng lại dữ liệu từ phía máy chủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu thập dữ liệu`}),` — tự động thu thập các phản hồi API thành công được đánh dấu để sử dụng toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhúng HTML`}),` — tạo một thẻ `,c.jsx(t.code,{children:`<script>`}),` an toàn với dữ liệu đã được JSON-serial hóa để nhúng vào tài liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa máy khách`}),` — cho phép `,c.jsx(t.code,{children:`ApiResponse`}),` tự động tải dữ liệu đã hydrat hóa ở phía máy khách.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`toclient`,children:c.jsx(t.code,{children:`toClient`})}),`
`,c.jsxs(t.p,{children:[`Lưu phản hồi API để hydrat hóa phía máy khách. Phương thức này chỉ thực thi trên máy chủ và chỉ dành cho các yêu cầu đã đặt `,c.jsx(t.code,{children:`global`}),` là true.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình yêu cầu API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: T`}),` — Dữ liệu phản hồi sẽ được chuyển đến máy khách.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`tostring`,children:c.jsx(t.code,{children:`toString`})}),`
`,c.jsxs(t.p,{children:[`Trả về chuỗi đại diện cho dữ liệu hydrat hóa đã thu thập, được bọc trong một thẻ `,c.jsx(t.code,{children:`<script>`}),` an toàn với ID duy nhất.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — Thẻ script HTML đã được định dạng.`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initResponse(response: ApiResponse): void`}),` — Khởi tạo thực thể `,c.jsx(t.code,{children:`ApiResponse`}),` với dữ liệu hydrat hóa nếu đang chạy trong môi trường DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apihydrationlist`,children:c.jsx(t.code,{children:`ApiHydrationList`})}),`
`,c.jsx(t.p,{children:`Danh sách các phản hồi API đã thu thập để hydrat hóa.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Đường dẫn endpoint API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method: ApiMethod`}),` — Phương thức HTTP đã sử dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — Chế độ tách trường `,c.jsx(t.code,{children:`data`}),` dùng để khớp phản hồi. Bản ghi mới dùng `,c.jsx(t.code,{children:`true`}),` nếu yêu cầu không đặt `,c.jsx(t.code,{children:`toData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response: any`}),` — Dữ liệu phản hồi từ máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hướng-dẫn-cơ-chế-hydrat-hóa`,children:`Hướng dẫn: Cơ chế Hydrat hóa`}),`
`,c.jsx(t.p,{children:`Các quy tắc và điều kiện sau đây xác định cách hệ thống hydrat hóa thu thập và chuyển dữ liệu giữa máy chủ và trình duyệt:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cờ toàn cục`}),` — chỉ các yêu cầu có thuộc tính `,c.jsx(t.code,{children:`global`}),` được đặt thành `,c.jsx(t.code,{children:`true`}),` mới được ghi lại để hydrat hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý tự động`}),` — cờ `,c.jsx(t.code,{children:`global`}),` được tự động đặt thành `,c.jsx(t.code,{children:`true`}),` cho tất cả các yêu cầu `,c.jsx(t.code,{children:`GET`}),`. Các phương thức khác yêu cầu bật thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi phía máy chủ`}),` — việc thu thập dữ liệu chỉ xảy ra ở phía máy chủ (nơi `,c.jsx(t.code,{children:`isDomRuntime()`}),` trả về false).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};