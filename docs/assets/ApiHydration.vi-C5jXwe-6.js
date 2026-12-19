import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiHydration - Giảm tải dữ liệu API`}),`
`,c.jsx(n.h1,{id:`lớp-apihydration`,children:`Lớp ApiHydration`}),`
`,c.jsx(n.p,{children:`Một lớp để thu thập dữ liệu API cho việc "hydrat hóa" (hydration) phía máy khách trong quá trình SSR (Server-Side Rendering). Nó cho phép máy chủ ghi lại các phản hồi API trong lần render đầu tiên và chuyển chúng đến máy khách, ngăn chặn các yêu cầu mạng dư thừa khi ứng dụng khởi tạo trong trình duyệt.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHydration`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý dữ liệu SSR. Trong hầu hết các trường hợp, bạn nên tương tác với việc hydrat hóa thông qua đối tượng `,c.jsx(n.code,{children:`Api`}),` toàn cục bằng các phương thức như `,c.jsx(n.code,{children:`Api.getHydrationScript()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa SSR`}),` — giảm số lượng yêu cầu sau khi tải trang bằng cách sử dụng lại dữ liệu từ phía máy chủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập dữ liệu`}),` — tự động thu thập các phản hồi API thành công được đánh dấu để sử dụng toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhúng HTML`}),` — tạo một thẻ `,c.jsx(n.code,{children:`<script>`}),` an toàn với dữ liệu đã được JSON-serial hóa để nhúng vào tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa máy khách`}),` — cho phép `,c.jsx(n.code,{children:`ApiResponse`}),` tự động tải dữ liệu đã hydrat hóa ở phía máy khách.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`toclient`,children:c.jsx(n.code,{children:`toClient`})}),`
`,c.jsxs(n.p,{children:[`Lưu phản hồi API để hydrat hóa phía máy khách. Phương thức này chỉ thực thi trên máy chủ và chỉ dành cho các yêu cầu đã đặt `,c.jsx(n.code,{children:`global`}),` là true.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiFetch: ApiFetch`}),` — Cấu hình yêu cầu API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: T`}),` — Dữ liệu phản hồi sẽ được chuyển đến máy khách.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`tostring`,children:c.jsx(n.code,{children:`toString`})}),`
`,c.jsxs(n.p,{children:[`Trả về chuỗi đại diện cho dữ liệu hydrat hóa đã thu thập, được bọc trong một thẻ `,c.jsx(n.code,{children:`<script>`}),` an toàn với ID duy nhất.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — Thẻ script HTML đã được định dạng.`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initResponse(response: ApiResponse): void`}),` — Khởi tạo thực thể `,c.jsx(n.code,{children:`ApiResponse`}),` với dữ liệu hydrat hóa nếu đang chạy trong môi trường DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apihydrationlist`,children:c.jsx(n.code,{children:`ApiHydrationList`})}),`
`,c.jsx(n.p,{children:`Danh sách các phản hồi API đã thu thập để hydrat hóa.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Đường dẫn endpoint API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method: ApiMethod`}),` — Phương thức HTTP đã sử dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — Chế độ tách trường `,c.jsx(n.code,{children:`data`}),` dùng để khớp phản hồi. Bản ghi mới dùng `,c.jsx(n.code,{children:`true`}),` nếu yêu cầu không đặt `,c.jsx(n.code,{children:`toData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response: any`}),` — Dữ liệu phản hồi từ máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-cơ-chế-hydrat-hóa`,children:`Hướng dẫn: Cơ chế Hydrat hóa`}),`
`,c.jsx(n.p,{children:`Các quy tắc và điều kiện sau đây xác định cách hệ thống hydrat hóa thu thập và chuyển dữ liệu giữa máy chủ và trình duyệt:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cờ toàn cục`}),` — chỉ các yêu cầu có thuộc tính `,c.jsx(n.code,{children:`global`}),` được đặt thành `,c.jsx(n.code,{children:`true`}),` mới được ghi lại để hydrat hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý tự động`}),` — cờ `,c.jsx(n.code,{children:`global`}),` được tự động đặt thành `,c.jsx(n.code,{children:`true`}),` cho tất cả các yêu cầu `,c.jsx(n.code,{children:`GET`}),`. Các phương thức khác yêu cầu bật thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi phía máy chủ`}),` — việc thu thập dữ liệu chỉ xảy ra ở phía máy chủ (nơi `,c.jsx(n.code,{children:`isDomRuntime()`}),` trả về false).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};