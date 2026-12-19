import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaSocialUrl - Trình tạo và định dạng URL hồ sơ mạng xã hội`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocialurl`,children:`Lớp MediaSocialUrl`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocialUrl`}),` là một `,c.jsx(n.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để tạo và định dạng các liên kết hồ sơ mạng xã hội chuẩn tắc từ tên người dùng, định danh từng phần hoặc chuỗi người dùng nhập cho hơn 35 nền tảng được hỗ trợ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo URL chuẩn tắc`}),` — tự động xây dựng các liên kết hồ sơ hợp lệ, đầy đủ từ tên người dùng hoặc định danh thô.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn ngừa trùng lặp tiền tố`}),` — phát hiện an toàn nếu chuỗi đầu vào đã chứa tên miền, giao thức (`,c.jsx(n.code,{children:`http`}),`, `,c.jsx(n.code,{children:`https`}),`) hoặc `,c.jsx(n.code,{children:`www`}),`, tự động chuẩn hóa mà không lặp lại tiền tố thông qua `,c.jsx(n.code,{children:`replacePrefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phòng chống chèn giao thức độc hại`}),` — chặn nghiêm ngặt các lược đồ nguy hiểm (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), ngay lập tức trả về chuỗi rỗng để ngăn chặn tấn công XSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch dữ liệu đầu vào`}),` — tự động loại bỏ ký tự `,c.jsx(n.code,{children:`@`}),` ở đầu và cắt tỉa các khoảng trắng thừa xung quanh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp hậu tố`}),` — tự động bổ sung hậu tố đường dẫn nếu được cấu hình theo nền tảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phụ thuộc bên ngoài`}),` — các thao tác xử lý chuỗi thuần đồng hình, an toàn 100% khi kết xuất phía máy chủ (SSR), hỗ trợ đầy đủ tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Phương thức chính để xây dựng URL hồ sơ hoàn chỉnh từ mã mạng xã hội và tên người dùng/giá trị đầu vào.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh mạng xã hội (ví dụ: `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: InputSocialValue`}),` — tên người dùng, chuỗi từng phần, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — chuỗi URL hồ sơ đầy đủ, hoặc chuỗi rỗng nếu giá trị đầu vào trống hoặc chứa các lược đồ nguy hiểm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

const profileUrl = MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// Kết quả: 'https://github.com/dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toPrefix(value: string, item?: InputSocialItem): string | undefined`}),` — định dạng chuỗi URL bằng cách sử dụng cấu hình tiền tố và biểu thức chính quy prefixClear của mục dữ liệu nếu tiền tố được xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — thêm hậu tố của nền tảng vào chuỗi URL nếu chuỗi chưa kết thúc bằng hậu tố đó.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — các kiểu dữ liệu đầu vào được hỗ trợ đại diện cho tên người dùng hoặc chuỗi URL từng phần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

// Xây dựng URL hồ sơ từ tên người dùng thuần
MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// -> 'https://github.com/dxtmisha'

// Tự động loại bỏ ký tự @ ở đầu
MediaSocialUrl.get(InputSocialType.telegram, '@dxtmisha')
// -> 'https://t.me/dxtmisha'

// Tránh lặp lại tiền tố khi truyền URL đầy đủ
MediaSocialUrl.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

MediaSocialUrl.get(InputSocialType.github, 'github.com/dxtmisha')
// -> 'https://github.com/dxtmisha'

// Giữ nguyên kiểu chữ hoa/thường của tên người dùng
MediaSocialUrl.get(InputSocialType.github, 'DxTMiShA')
// -> 'https://github.com/DxTMiShA'

// Chặn các giao thức URL nguy hiểm
MediaSocialUrl.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Trả về chuỗi rỗng khi đầu vào rỗng
MediaSocialUrl.get(InputSocialType.github, '')
// -> ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};