import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiDefault - Dữ liệu API mặc định`}),`
`,c.jsx(n.h1,{id:`lớp-apidefault`,children:`Lớp ApiDefault`}),`
`,c.jsxs(n.p,{children:[`Một lớp để quản lý dữ liệu mặc định cho các yêu cầu API. Nó cho phép thiết lập các tham số cơ bản cần được bao gồm trong mọi yêu cầu, hỗ trợ cả đối tượng thông thường và `,c.jsx(n.code,{children:`FormData`}),`. Điều này hữu ích để định nghĩa tập trung các trường chung như token, ID ứng dụng hoặc cài đặt ngôn ngữ.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiDefault`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),` (auxiliary class), được thiết kế để quản lý các giá trị mặc định của yêu cầu. Trong hầu hết các trường hợp, bạn nên định nghĩa chúng thông qua tham số `,c.jsx(n.code,{children:`requestDefault`}),` trong cấu hình `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định hóa tập trung`}),` — Định nghĩa các tham số chung một lần cho tất cả các cuộc gọi API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ nhiều định dạng`}),` — Hoạt động mượt mà với cả đối tượng JavaScript thuần túy và `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gộp dữ liệu thông minh`}),` — Gộp các giá trị mặc định với dữ liệu cụ thể của yêu cầu, ưu tiên dữ liệu yêu cầu thực tế nếu có sự trùng lặp khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — Hỗ trợ giao diện linh hoạt (chaining) để thiết lập các tham số.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`request`,children:c.jsx(n.code,{children:`request`})}),`
`,c.jsxs(n.p,{children:[`Gộp dữ liệu mặc định đã lưu vào một đối tượng yêu cầu hoặc thực thể `,c.jsx(n.code,{children:`FormData`}),` được cung cấp. Nếu đầu vào là một đối tượng thuần túy, nó sẽ trả về một đối tượng mới đã được gộp. Nếu đầu vào là `,c.jsx(n.code,{children:`FormData`}),`, nó sẽ thêm trực tiếp các khóa còn thiếu vào thực thể đó.`]}),`
`,c.jsxs(n.p,{children:[`Khi gửi lại cùng một `,c.jsx(n.code,{children:`FormData`}),`, các trường đã có giữ nguyên giá trị, kể cả các giá trị mặc định được thêm trong lần chuẩn bị đầu tiên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: ApiFetch['request']`}),` — Dữ liệu yêu cầu gốc (Đối tượng, FormData hoặc Chuỗi).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ApiFetch['request']`}),` — Dữ liệu yêu cầu đã được chuyển đổi.`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem dữ liệu mặc định đã được thiết lập chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, unknown> | undefined`}),` — Trả về đối tượng dữ liệu mặc định hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(request: ApiDefaultValue): this`}),` — Thiết lập dữ liệu mặc định cho tất cả các yêu cầu trong tương lai.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apidefaultvalue`,children:c.jsx(n.code,{children:`ApiDefaultValue`})}),`
`,c.jsx(n.p,{children:`Một đối tượng thuần túy đại diện cho các tham số mặc định.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: any`}),` — Các cặp khóa-giá trị được sử dụng làm mặc định.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};