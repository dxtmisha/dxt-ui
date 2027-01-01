import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Functions/toClear - Xóa giao thức URL, tiền tố www và ký tự @ ở đầu`}),`
`,c.jsx(n.h1,{id:`toclear`,children:c.jsx(n.code,{children:`toClear`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`toClear`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hàm tiện ích hỗ trợ làm sạch và chuẩn hóa địa chỉ URL cùng tên người dùng. Thực hiện loại bỏ các giao thức web (`,c.jsx(n.code,{children:`http`}),`, `,c.jsx(n.code,{children:`https`}),`), các dấu gạch chéo giao thức (`,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), tiền tố tên miền phụ `,c.jsx(n.code,{children:`www.`}),` và các ký tự `,c.jsx(n.code,{children:`@`}),` ở đầu chuỗi, đồng thời chuyển đổi tên miền về chữ thường nhưng vẫn giữ nguyên tuyệt đối định dạng chữ hoa/chữ thường của đường dẫn, tham số truy vấn và tên tài khoản.`]}),`
`,c.jsx(n.h2,{id:`tổng-quan`,children:`Tổng quan`}),`
`,c.jsxs(n.p,{children:[`Khi xử lý dữ liệu nhập từ người dùng trong các trường hồ sơ mạng xã hội, người dùng có thể nhập dưới nhiều định dạng khác nhau: đường dẫn đầy đủ (`,c.jsx(n.code,{children:`https://github.com/dxtmisha`}),`), địa chỉ có tên miền phụ (`,c.jsx(n.code,{children:`www.instagram.com/my_profile`}),`), liên kết tương đối theo giao thức (`,c.jsx(n.code,{children:`//vk.com/id123`}),`), tên tài khoản có tiền tố `,c.jsx(n.code,{children:`@`}),` (`,c.jsx(n.code,{children:`@dxtmisha`}),`, `,c.jsx(n.code,{children:`@@user`}),`) hoặc tên đăng nhập thông thường (`,c.jsx(n.code,{children:`john_doe`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Hàm `,c.jsx(n.code,{children:`toClear`}),` chuẩn hóa các giá trị đầu vào về một định dạng thống nhất:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ tiền tố web:`}),` Xóa các giao thức `,c.jsx(n.code,{children:`http:`}),`, `,c.jsx(n.code,{children:`https:`}),`, các dấu gạch chéo giao thức (từ 2 dấu trở lên, bao gồm `,c.jsx(n.code,{children:`//`}),`, `,c.jsx(n.code,{children:`///`}),`), tiền tố `,c.jsx(n.code,{children:`www.`}),` và chuỗi ký tự `,c.jsx(n.code,{children:`@`}),` ở đầu chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa chữ thường thông minh:`}),` Tích hợp hàm `,c.jsx(n.a,{href:`?path=/docs/dxtmisha-vi-media-functions-tolower--docs`,children:c.jsx(n.code,{children:`toLower`})}),` để chuyển đổi phần tên miền sang chữ thường theo chuẩn `,c.jsx(n.strong,{children:`RFC 3986`}),`, nhưng vẫn bảo toàn nguyên vẹn chữ hoa/chữ thường của đường dẫn, tham số truy vấn và tên tài khoản (ví dụ `,c.jsx(n.code,{children:`github.com/DxTMiShA`}),` hoặc `,c.jsx(n.code,{children:`@MyProfile`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo toàn `,c.jsx(n.code,{children:`@`}),` bên trong đường dẫn:`]}),` Các ký tự `,c.jsx(n.code,{children:`@`}),` nằm bên trong đường dẫn sau tên miền (ví dụ `,c.jsx(n.code,{children:`tiktok.com/@CoolUser`}),`) được giữ nguyên vẹn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ dấu gạch chéo đơn:`}),` Dấu gạch chéo đơn ở đầu (ví dụ `,c.jsx(n.code,{children:`/dxtmisha`}),`) không bị xóa, hàm chỉ loại bỏ các chuỗi gạch chéo kép của giao thức (từ 2 trở lên).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý an toàn giá trị rỗng và số:`}),` Tự động cắt khoảng trắng thừa ở hai đầu, trả về chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` an toàn cho `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc khi gọi không truyền tham số `,c.jsx(n.code,{children:`toClear()`}),`, đồng thời chuyển đổi số sang chuỗi chính xác (bảo toàn `,c.jsx(n.code,{children:`0`}),` và số âm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống tấn công ReDoS & Tốc độ tuyến tính ($O(n)$):`}),` Biểu thức chính quy được tối ưu hóa không chứa bộ định lượng lồng nhau, loại bỏ hoàn toàn nguy cơ tấn công từ chối dịch vụ ReDoS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuần túy & Tất định:`}),` Hàm không lưu trạng thái (stateless), không tạo tác dụng phụ và có tính lũy đẳng (`,c.jsx(n.code,{children:`toClear(toClear(val)) === toClear(val)`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: InputSocialValue`}),` — URL, chuỗi, số, `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` cần làm sạch.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string`}),` — Chuỗi đã được làm sạch không còn giao thức, `,c.jsx(n.code,{children:`www.`}),` và các ký tự `,c.jsx(n.code,{children:`@`}),` ở đầu, hoặc chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` nếu giá trị đầu vào là nullish.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Xóa giao thức web chuẩn (http / https)
toClear('https://github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('http://github.com/dxtmisha') // 'github.com/dxtmisha'

// Xóa dấu gạch chéo tương đối và lặp lại (từ 2 dấu trở lên)
toClear('//github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('///github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https:////github.com/dxtmisha') // 'github.com/dxtmisha'

// Xóa tiền tố www có hoặc không có giao thức
toClear('www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('https://www.github.com/dxtmisha') // 'github.com/dxtmisha'
toClear('//www.github.com/dxtmisha') // 'github.com/dxtmisha'

// Xóa ký tự @ ở đầu (đơn hoặc lặp lại)
toClear('@dxtmisha') // 'dxtmisha'
toClear('@@dxtmisha') // 'dxtmisha'
toClear('https://@dxtmisha') // 'dxtmisha'
toClear('www.@dxtmisha') // 'dxtmisha'

// Chuyển tên miền về chữ thường, bảo toàn chữ hoa/thường của đường dẫn và tài khoản
toClear('HTTPS://GITHUB.COM/DxTMiShA') // 'github.com/DxTMiShA'
toClear('WWW.INSTAGRAM.COM/MyProfile') // 'instagram.com/MyProfile'
toClear('@CamelCaseUser') // 'CamelCaseUser'

// Giữ nguyên ký tự @ bên trong đường dẫn URL sau tên miền
toClear('https://www.tiktok.com/@CoolUser') // 'tiktok.com/@CoolUser'

// Chuỗi không có tiền tố cần xóa được giữ nguyên
toClear('dxtmisha') // 'dxtmisha'
toClear('john_doe') // 'john_doe'

// Các giao thức không phải http không bị xóa
toClear('skype:DxTMiShA') // 'skype:DxTMiShA'
toClear('mailto:support@example.com') // 'mailto:support@example.com'

// Hỗ trợ Unicode và Emoji
toClear('https://вконтакте.рф/id123') // 'вконтакте.рф/id123'
toClear('https://zalo.me/nguyễn') // 'zalo.me/nguyễn'
toClear('https://t.me/🚀channel') // 't.me/🚀channel'
toClear('@🚀rocket') // '🚀rocket'

// Giá trị rỗng, gọi không tham số và số
toClear() // ''
toClear(null) // ''
toClear(undefined) // ''
toClear('   ') // ''
toClear(0) // '0'
toClear(12345) // '12345'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};