import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/replacePrefix - Thay thế tiền tố URL cho mạng xã hội`}),`
`,c.jsx(n.h1,{id:`replaceprefix`,children:c.jsx(n.code,{children:`replacePrefix`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`replacePrefix`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Thay thế mẫu tiền tố tên miền đã được nhận diện trong một chuỗi bằng tiền tố URL đầy đủ chuẩn hóa dựa trên cấu hình mạng xã hội (`,c.jsx(n.code,{children:`InputSocialItem`}),`). Tự động loại bỏ các dấu gạch chéo dư thừa ở đầu (`,c.jsx(n.code,{children:`/`}),`) và ký hiệu tên người dùng (`,c.jsx(n.code,{children:`@`}),`) khỏi phần còn lại để tạo liên kết hồ sơ chuẩn hóa.`]}),`
`,c.jsx(n.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(n.p,{children:[`Khi người dùng nhập tên tài khoản mạng xã hội, dữ liệu thường có nhiều định dạng khác nhau: tên người dùng đơn thuần (`,c.jsx(n.code,{children:`dxtmisha`}),`), tên người dùng có tiền tố `,c.jsx(n.code,{children:`@`}),` (`,c.jsx(n.code,{children:`@dxtmisha`}),`), tên miền chứa nhiều dấu gạch chéo (`,c.jsx(n.code,{children:`github.com///dxtmisha`}),`), hoặc liên kết hỗn hợp (`,c.jsx(n.code,{children:`github.com/@dxtmisha`}),`). Hàm `,c.jsx(n.code,{children:`replacePrefix`}),` chuẩn hóa các biến thể này thành một liên kết chuẩn bằng cách sử dụng các thuộc tính cấu hình `,c.jsx(n.code,{children:`prefixClear`}),` và `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa tiền tố:`}),` Thay thế tiền tố tên miền khớp (`,c.jsx(n.code,{children:`prefixClear`}),`) bằng URL đầy đủ (`,c.jsx(n.code,{children:`prefix`}),`, ví dụ: `,c.jsx(n.code,{children:`https://github.com/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp dấu phân cách và ký hiệu @:`}),` Cắt bỏ các dấu gạch chéo đơn hoặc lặp lại cùng các ký hiệu `,c.jsx(n.code,{children:`@`}),` (`,c.jsx(n.code,{children:`///`}),`, `,c.jsx(n.code,{children:`@@`}),`, `,c.jsx(n.code,{children:`/@/@`}),`) ở đầu chuỗi còn lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo toàn đường dẫn con và tham số:`}),` Giữ nguyên các đường dẫn lồng nhau, chuỗi truy vấn (`,c.jsx(n.code,{children:`?tab=repositories`}),`) và định danh thẻ hash (`,c.jsx(n.code,{children:`#readme`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không làm hỏng dữ liệu gốc:`}),` Trả về chuỗi ban đầu nếu thiếu `,c.jsx(n.code,{children:`prefixClear`}),`, `,c.jsx(n.code,{children:`prefix`}),` hoặc giá trị không khớp với mẫu tiền tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy chuẩn mẫu RegExp:`}),` Biểu thức chính quy `,c.jsx(n.code,{children:`prefixClear`}),` trong `,c.jsx(n.code,{children:`InputSocialItem`}),` nên bắt đầu bằng ký tự neo `,c.jsx(n.code,{children:`^`}),` và không được sử dụng các cờ có trạng thái (`,c.jsx(n.code,{children:`g`}),` hoặc `,c.jsx(n.code,{children:`y`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Chuỗi URL, liên kết hoặc tên người dùng đầu vào cần định dạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem`}),` — Cấu hình mạng xã hội chứa `,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`prefixClear`}),` và siêu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMatched?: boolean`}),` — Cờ tùy chọn cho biết mẫu `,c.jsx(n.code,{children:`prefixClear`}),` đã khớp trước đó hay chưa (bỏ qua kiểm tra RegExp nội bộ để tối ưu hóa hiệu năng).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Trả về URL đã được định dạng với tiền tố đầy đủ, hoặc chuỗi ban đầu nếu không có mẫu nào khớp hoặc không cần thay thế.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType, type InputSocialItem } from '@dxtmisha/media'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};