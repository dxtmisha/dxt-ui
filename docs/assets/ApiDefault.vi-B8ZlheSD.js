import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiDefault - Dữ liệu API mặc định`}),`
`,c.jsx(t.h1,{id:`lớp-apidefault`,children:`Lớp ApiDefault`}),`
`,c.jsxs(t.p,{children:[`Một lớp để quản lý dữ liệu mặc định cho các yêu cầu API. Nó cho phép thiết lập các tham số cơ bản cần được bao gồm trong mọi yêu cầu, hỗ trợ cả đối tượng thông thường và `,c.jsx(t.code,{children:`FormData`}),`. Điều này hữu ích để định nghĩa tập trung các trường chung như token, ID ứng dụng hoặc cài đặt ngôn ngữ.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiDefault`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý các giá trị mặc định của yêu cầu. Trong hầu hết các trường hợp, bạn nên định nghĩa chúng thông qua tham số `,c.jsx(t.code,{children:`requestDefault`}),` trong cấu hình `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định hóa tập trung`}),` — Định nghĩa các tham số chung một lần cho tất cả các cuộc gọi API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ nhiều định dạng`}),` — Hoạt động mượt mà với cả đối tượng JavaScript thuần túy và `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gộp dữ liệu thông minh`}),` — Gộp các giá trị mặc định với dữ liệu cụ thể của yêu cầu, ưu tiên dữ liệu yêu cầu thực tế nếu có sự trùng lặp khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — Hỗ trợ giao diện linh hoạt (chaining) để thiết lập các tham số.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Gộp dữ liệu mặc định đã lưu vào một đối tượng yêu cầu hoặc thực thể `,c.jsx(t.code,{children:`FormData`}),` được cung cấp. Nếu đầu vào là một đối tượng thuần túy, nó sẽ trả về một đối tượng mới đã được gộp. Nếu đầu vào là `,c.jsx(t.code,{children:`FormData`}),`, nó sẽ thêm trực tiếp các khóa còn thiếu vào thực thể đó.`]}),`
`,c.jsxs(t.p,{children:[`Khi gửi lại cùng một `,c.jsx(t.code,{children:`FormData`}),`, các trường đã có giữ nguyên giá trị, kể cả các giá trị mặc định được thêm trong lần chuẩn bị đầu tiên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu gốc (Đối tượng, FormData hoặc Chuỗi).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ApiFetch['request']`}),` — Dữ liệu yêu cầu đã được chuyển đổi.`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Kiểm tra xem dữ liệu mặc định đã được thiết lập chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Record<string, unknown> | undefined`}),` — Trả về đối tượng dữ liệu mặc định hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(request: ApiDefaultValue): this`}),` — Thiết lập dữ liệu mặc định cho tất cả các yêu cầu trong tương lai.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apidefaultvalue`,children:c.jsx(t.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(t.p,{children:`Một đối tượng thuần túy đại diện cho các tham số mặc định.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: any`}),` — Các cặp khóa-giá trị được sử dụng làm mặc định.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};