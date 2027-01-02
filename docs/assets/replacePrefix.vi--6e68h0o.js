import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/replacePrefix - Thay thế tiền tố URL cho mạng xã hội`}),`
`,c.jsx(t.h1,{id:`replaceprefix`,children:c.jsx(t.code,{children:`replacePrefix`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`replacePrefix`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Thay thế mẫu tiền tố tên miền đã được nhận diện trong một chuỗi bằng tiền tố URL đầy đủ chuẩn hóa dựa trên cấu hình mạng xã hội (`,c.jsx(t.code,{children:`InputSocialItem`}),`). Tự động loại bỏ các dấu gạch chéo dư thừa ở đầu (`,c.jsx(t.code,{children:`/`}),`) và ký hiệu tên người dùng (`,c.jsx(t.code,{children:`@`}),`) khỏi phần còn lại để tạo liên kết hồ sơ chuẩn hóa.`]}),`
`,c.jsx(t.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(t.p,{children:[`Khi người dùng nhập tên tài khoản mạng xã hội, dữ liệu thường có nhiều định dạng khác nhau: tên người dùng đơn thuần (`,c.jsx(t.code,{children:`dxtmisha`}),`), tên người dùng có tiền tố `,c.jsx(t.code,{children:`@`}),` (`,c.jsx(t.code,{children:`@dxtmisha`}),`), tên miền chứa nhiều dấu gạch chéo (`,c.jsx(t.code,{children:`github.com///dxtmisha`}),`), hoặc liên kết hỗn hợp (`,c.jsx(t.code,{children:`github.com/@dxtmisha`}),`). Hàm `,c.jsx(t.code,{children:`replacePrefix`}),` chuẩn hóa các biến thể này thành một liên kết chuẩn bằng cách sử dụng các thuộc tính cấu hình `,c.jsx(t.code,{children:`prefixClear`}),` và `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa tiền tố:`}),` Thay thế tiền tố tên miền khớp (`,c.jsx(t.code,{children:`prefixClear`}),`) bằng URL đầy đủ (`,c.jsx(t.code,{children:`prefix`}),`, ví dụ: `,c.jsx(t.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp dấu phân cách và ký hiệu @:`}),` Cắt bỏ các dấu gạch chéo đơn hoặc lặp lại cùng các ký hiệu `,c.jsx(t.code,{children:`@`}),` (`,c.jsx(t.code,{children:`///`}),`, `,c.jsx(t.code,{children:`@@`}),`, `,c.jsx(t.code,{children:`/@/@`}),`) ở đầu chuỗi còn lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo toàn đường dẫn con và tham số:`}),` Giữ nguyên các đường dẫn lồng nhau, chuỗi truy vấn (`,c.jsx(t.code,{children:`?tab=repositories`}),`) và định danh thẻ hash (`,c.jsx(t.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không làm hỏng dữ liệu gốc:`}),` Trả về chuỗi ban đầu nếu thiếu `,c.jsx(t.code,{children:`prefixClear`}),`, `,c.jsx(t.code,{children:`prefix`}),` hoặc giá trị không khớp với mẫu tiền tố.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy chuẩn mẫu RegExp:`}),` Biểu thức chính quy `,c.jsx(t.code,{children:`prefixClear`}),` trong `,c.jsx(t.code,{children:`InputSocialItem`}),` nên bắt đầu bằng ký tự neo `,c.jsx(t.code,{children:`^`}),` và không được sử dụng các cờ có trạng thái (`,c.jsx(t.code,{children:`g`}),` hoặc `,c.jsx(t.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Chuỗi URL, liên kết hoặc tên người dùng đầu vào cần định dạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: InputSocialItem`}),` — Cấu hình mạng xã hội chứa `,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`prefixClear`}),` và siêu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMatched?: boolean`}),` — Cờ tùy chọn cho biết mẫu `,c.jsx(t.code,{children:`prefixClear`}),` đã khớp trước đó hay chưa (bỏ qua kiểm tra RegExp nội bộ để tối ưu hóa hiệu năng).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string`}),` — Trả về URL đã được định dạng với tiền tố đầy đủ, hoặc chuỗi ban đầu nếu không có mẫu nào khớp hoặc không cần thay thế.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

const githubItem: InputSocialItem = {
  code: InputSocialType.github,
  name: 'GitHub',
  prefixClear: /^github\\.com(?:\\/|$)/i,
  prefix: 'https://github.com/'
}

// Thay thế tiền tố tiêu chuẩn
replacePrefix('github.com/dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com', githubItem) // 'https://github.com/'

// Cắt bỏ ký tự @ và các dấu gạch chéo dư thừa ở đầu
replacePrefix('github.com/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com///dxtmisha', githubItem) // 'https://github.com/dxtmisha'
replacePrefix('github.com/@/@dxtmisha', githubItem) // 'https://github.com/dxtmisha'

// Bảo toàn đường dẫn con, tham số truy vấn và thẻ hash
replacePrefix('github.com/dxtmisha/dxt-ui?tab=stars#readme', githubItem)
// 'https://github.com/dxtmisha/dxt-ui?tab=stars#readme'

// Giá trị không khớp được giữ nguyên
replacePrefix('gitlab.com/dxtmisha', githubItem) // 'gitlab.com/dxtmisha'
replacePrefix('dxtmisha', githubItem) // 'dxtmisha'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};