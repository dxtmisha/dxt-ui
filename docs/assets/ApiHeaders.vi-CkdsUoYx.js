import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiHeaders - Tiêu đề yêu cầu API`}),`
`,c.jsx(n.h1,{id:`lớp-apiheaders`,children:`Lớp ApiHeaders`}),`
`,c.jsxs(n.p,{children:[`Một lớp để quản lý và gộp các tiêu đề (headers) yêu cầu HTTP. Nó xử lý các tiêu đề mặc định cho toàn bộ ứng dụng, tiêu đề tùy chỉnh cho các yêu cầu cụ thể và việc tự động gán `,c.jsx(n.code,{children:`Content-Type`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiHeaders`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý các tiêu đề HTTP. Trong hầu hết các trường hợp, bạn nên định nghĩa các tiêu đề toàn cục thông qua tham số `,c.jsx(n.code,{children:`headers`}),` trong cấu hình `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu đề mặc định`}),` — Thiết lập các tiêu đề chung một lần duy nhất, ví dụ như `,c.jsx(n.code,{children:`Authorization`}),` hoặc `,c.jsx(n.code,{children:`X-App-Version`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Content-Type động`}),` — Tự động quản lý tiêu đề `,c.jsx(n.code,{children:`Content-Type`}),` (mặc định là `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gộp an toàn`}),` — Gộp nhiều nguồn tiêu đề khác nhau mà không làm thay đổi các đối tượng gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực`}),` — Đảm bảo chỉ các đối tượng hợp lệ mới được xử lý dưới dạng tiêu đề.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Giao thoa tiêu đề mặc định với những tiêu đề tùy chỉnh và tiêm `,c.jsx(n.code,{children:`Content-Type`}),`. Nếu tham số `,c.jsx(n.code,{children:`value`}),` là `,c.jsx(n.code,{children:`null`}),`, các tiêu đề sẽ bị tắt.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Các tiêu đề tùy chỉnh để gộp với mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | undefined | null`}),` — Giá trị `,c.jsx(n.code,{children:`Content-Type`}),` (mặc định là `,c.jsx(n.code,{children:`application/json;charset=UTF-8`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — Đối tượng tiêu đề đã được gộp.`]}),`
`,c.jsx(n.h4,{id:`getbyrequest`,children:c.jsx(n.code,{children:`getByRequest`})}),`
`,c.jsxs(n.p,{children:[`Một phiên bản chuyên biệt của `,c.jsx(n.code,{children:`get`}),` để điều chỉnh tiêu đề theo loại yêu cầu. Với `,c.jsx(n.code,{children:`FormData`}),`, phương thức bỏ `,c.jsx(n.code,{children:`Content-Type`}),` khỏi tập tiêu đề mặc định và tiêu đề yêu cầu đã gộp để `,c.jsx(n.code,{children:`fetch`}),` tạo boundary multipart.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu (Đối tượng, FormData hoặc Chuỗi).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Record<string, string> | null`}),` — Các tiêu đề tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string | null`}),` — `,c.jsx(n.code,{children:`Content-Type`}),` mong muốn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Record<string, string> | undefined`}),` — Đối tượng tiêu đề đã được xử lý.`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(headers: ApiHeadersValue): this`}),` — Thiết lập hoặc cập nhật đối tượng tiêu đề mặc định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apiheadersvalue`,children:c.jsx(n.code,{children:`ApiHeadersValue`})}),`
`,c.jsx(n.p,{children:`Một đối tượng thuần túy đại diện cho các tiêu đề HTTP.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: string`}),` — Các cặp khóa-giá trị trong đó khóa là tên tiêu đề và giá trị là nội dung tiêu đề.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};