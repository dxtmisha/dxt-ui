import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiHeaders - Tiêu đề yêu cầu API`}),`
`,c.jsx(t.h1,{id:`lớp-apiheaders`,children:`Lớp ApiHeaders`}),`
`,c.jsxs(t.p,{children:[`Một lớp để quản lý và gộp các tiêu đề (headers) yêu cầu HTTP. Nó xử lý các tiêu đề mặc định cho toàn bộ ứng dụng, tiêu đề tùy chỉnh cho các yêu cầu cụ thể và việc tự động gán `,c.jsx(t.code,{children:`Content-Type`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiHeaders`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý các tiêu đề HTTP. Trong hầu hết các trường hợp, bạn nên định nghĩa các tiêu đề toàn cục thông qua tham số `,c.jsx(t.code,{children:`headers`}),` trong cấu hình `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu đề mặc định`}),` — Thiết lập các tiêu đề chung một lần duy nhất, ví dụ như `,c.jsx(t.code,{children:`Authorization`}),` hoặc `,c.jsx(t.code,{children:`X-App-Version`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Content-Type động`}),` — Tự động quản lý tiêu đề `,c.jsx(t.code,{children:`Content-Type`}),` (mặc định là `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gộp an toàn`}),` — Gộp nhiều nguồn tiêu đề khác nhau mà không làm thay đổi các đối tượng gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực`}),` — Đảm bảo chỉ các đối tượng hợp lệ mới được xử lý dưới dạng tiêu đề.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Giao thoa tiêu đề mặc định với những tiêu đề tùy chỉnh và tiêm `,c.jsx(t.code,{children:`Content-Type`}),`. Nếu tham số `,c.jsx(t.code,{children:`value`}),` là `,c.jsx(t.code,{children:`null`}),`, các tiêu đề sẽ bị tắt.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Các tiêu đề tùy chỉnh để gộp với mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | undefined | null`}),` — Giá trị `,c.jsx(t.code,{children:`Content-Type`}),` (mặc định là `,c.jsx(t.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — Đối tượng tiêu đề đã được gộp.`]}),`
`,c.jsx(t.h4,{id:`getbyrequest`,children:c.jsx(t.code,{children:`getByRequest`})}),`
`,c.jsxs(t.p,{children:[`Một phiên bản chuyên biệt của `,c.jsx(t.code,{children:`get`}),` để điều chỉnh tiêu đề theo loại yêu cầu. Với `,c.jsx(t.code,{children:`FormData`}),`, phương thức bỏ `,c.jsx(t.code,{children:`Content-Type`}),` khỏi tập tiêu đề mặc định và tiêu đề yêu cầu đã gộp để `,c.jsx(t.code,{children:`fetch`}),` tạo boundary multipart.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu (Đối tượng, FormData hoặc Chuỗi).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Record<string, string> | null`}),` — Các tiêu đề tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string | null`}),` — `,c.jsx(t.code,{children:`Content-Type`}),` mong muốn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Record<string, string> | undefined`}),` — Đối tượng tiêu đề đã được xử lý.`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(headers: ApiHeadersValue): this`}),` — Thiết lập hoặc cập nhật đối tượng tiêu đề mặc định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apiheadersvalue`,children:c.jsx(t.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(t.p,{children:`Một đối tượng thuần túy đại diện cho các tiêu đề HTTP.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: string`}),` — Các cặp khóa-giá trị trong đó khóa là tên tiêu đề và giá trị là nội dung tiêu đề.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};