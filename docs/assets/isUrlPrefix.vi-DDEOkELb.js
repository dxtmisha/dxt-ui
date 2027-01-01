import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/isUrlPrefix - Kiểm tra khớp mẫu tiền tố URL`}),`
`,c.jsx(t.h1,{id:`isurlprefix`,children:c.jsx(t.code,{children:`isUrlPrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`isUrlPrefix`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hàm tiện ích hỗ trợ kiểm tra xem một chuỗi hoặc URL có khớp với mẫu biểu thức chính quy (RegExp) của tiền tố URL đã chỉ định hay không. Hàm xử lý an toàn các mẫu không bắt buộc hoặc chưa được xác định (`,c.jsx(t.code,{children:`undefined`}),`), trả về kiểu boolean nguyên thủy.`]}),`
`,c.jsx(t.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isUrlPrefix`}),` được sử dụng nội bộ trong các bộ xử lý liên kết mạng xã hội và trường nhập liệu để xác minh xem tên người dùng, liên kết hoặc dữ liệu người dùng nhập có bắt đầu bằng tiền tố tên miền hoặc giao thức đã nhận diện trước khi tiến hành chuẩn hóa hay không.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý an toàn khi thiếu mẫu:`}),` Trả về `,c.jsx(t.code,{children:`false`}),` một cách an toàn nếu tham số `,c.jsx(t.code,{children:`prefix`}),` là `,c.jsx(t.code,{children:`undefined`}),` hoặc rỗng mà không gây ra lỗi runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực bằng biểu thức chính quy:`}),` Sử dụng cơ chế so khớp tiêu chuẩn (`,c.jsx(t.code,{children:`RegExp.test`}),`) để kiểm tra tiền tố tên miền và giao thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hàm thuần túy & Tất định:`}),` Không làm thay đổi giá trị đầu vào, không tạo ra tác dụng phụ (side-effects), duy trì hiệu suất $O(1)$.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Chuỗi hoặc URL cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: RegExp`}),` — Mẫu biểu thức chính quy của tiền tố URL (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu chuỗi khớp với mẫu tiền tố, ngược lại trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Mẫu tiền tố tên miền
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};