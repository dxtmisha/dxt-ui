import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/isUrlPrefix - Kiểm tra khớp mẫu tiền tố URL`}),`
`,c.jsx(n.h1,{id:`isurlprefix`,children:c.jsx(n.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`isUrlPrefix`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hàm tiện ích hỗ trợ kiểm tra xem một chuỗi hoặc URL có khớp với mẫu biểu thức chính quy (RegExp) của tiền tố URL đã chỉ định hay không. Hàm xử lý an toàn các mẫu không bắt buộc hoặc chưa được xác định (`,c.jsx(n.code,{children:`undefined`}),`), trả về kiểu boolean nguyên thủy.`]}),`
`,c.jsx(n.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isUrlPrefix`}),` được sử dụng nội bộ trong các bộ xử lý liên kết mạng xã hội và trường nhập liệu để xác minh xem tên người dùng, liên kết hoặc dữ liệu người dùng nhập có bắt đầu bằng tiền tố tên miền hoặc giao thức đã nhận diện trước khi tiến hành chuẩn hóa hay không.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý an toàn khi thiếu mẫu:`}),` Trả về `,c.jsx(n.code,{children:`false`}),` một cách an toàn nếu tham số `,c.jsx(n.code,{children:`prefix`}),` là `,c.jsx(n.code,{children:`undefined`}),` hoặc rỗng mà không gây ra lỗi runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực bằng biểu thức chính quy:`}),` Sử dụng cơ chế so khớp tiêu chuẩn (`,c.jsx(n.code,{children:`RegExp.test`}),`) để kiểm tra tiền tố tên miền và giao thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hàm thuần túy & Tất định:`}),` Không làm thay đổi giá trị đầu vào, không tạo ra tác dụng phụ (side-effects), duy trì hiệu suất $O(1)$.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Chuỗi hoặc URL cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: RegExp`}),` — Mẫu biểu thức chính quy của tiền tố URL (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu chuỗi khớp với mẫu tiền tố, ngược lại trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Mẫu tiền tố tên miền
const githubPrefix = /^github\\.com(?:\\/|$)/i
isUrlPrefix('github.com/dxtmisha', githubPrefix) // true
isUrlPrefix('github.com', githubPrefix) // true
isUrlPrefix('github.com/dxtmisha/dxt-ui', githubPrefix) // true
isUrlPrefix('gitlab.com/dxtmisha', githubPrefix) // false
isUrlPrefix('mygithub.com', githubPrefix) // false

// Tiền tố có chứa giao thức
const telegramPrefix = /^https?:\\/\\/t\\.me(?:\\/|$)/i
isUrlPrefix('https://t.me/channel', telegramPrefix) // true
isUrlPrefix('http://t.me/channel', telegramPrefix) // true
isUrlPrefix('tg://resolve?domain=channel', telegramPrefix) // false

// Trường hợp không truyền mẫu tiền tố
isUrlPrefix('github.com', undefined) // false

// Hỗ trợ Unicode và dấu tiếng Việt
const zaloPrefix = /^zalo\\.me(?:\\/|$)/i
isUrlPrefix('zalo.me/tiếngviệt', zaloPrefix) // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};