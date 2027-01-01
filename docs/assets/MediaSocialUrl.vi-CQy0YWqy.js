import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocialUrl - Trình tạo và định dạng URL hồ sơ mạng xã hội`}),`
`,c.jsx(t.h1,{id:`lớp-mediasocialurl`,children:`Lớp MediaSocialUrl`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaSocialUrl`}),` là một `,c.jsx(t.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để tạo và định dạng các liên kết hồ sơ mạng xã hội chuẩn tắc từ tên người dùng, định danh từng phần hoặc chuỗi người dùng nhập cho hơn 35 nền tảng được hỗ trợ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo URL chuẩn tắc`}),` — tự động xây dựng các liên kết hồ sơ hợp lệ, đầy đủ từ tên người dùng hoặc định danh thô.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngăn ngừa trùng lặp tiền tố`}),` — phát hiện an toàn nếu chuỗi đầu vào đã chứa tên miền, giao thức (`,c.jsx(t.code,{children:`http`}),`, `,c.jsx(t.code,{children:`https`}),`) hoặc `,c.jsx(t.code,{children:`www`}),`, tự động chuẩn hóa mà không lặp lại tiền tố thông qua `,c.jsx(t.code,{children:`replacePrefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phòng chống chèn giao thức độc hại`}),` — chặn nghiêm ngặt các lược đồ nguy hiểm (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), ngay lập tức trả về chuỗi rỗng để ngăn chặn tấn công XSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm sạch dữ liệu đầu vào`}),` — tự động loại bỏ ký tự `,c.jsx(t.code,{children:`@`}),` ở đầu và cắt tỉa các khoảng trắng thừa xung quanh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp hậu tố`}),` — tự động bổ sung hậu tố đường dẫn nếu được cấu hình theo nền tảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không có phụ thuộc bên ngoài`}),` — các thao tác xử lý chuỗi thuần đồng hình, an toàn 100% khi kết xuất phía máy chủ (SSR), hỗ trợ đầy đủ tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Phương thức chính để xây dựng URL hồ sơ hoàn chỉnh từ mã mạng xã hội và tên người dùng/giá trị đầu vào.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — mã định danh mạng xã hội (ví dụ: `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: InputSocialValue`}),` — tên người dùng, chuỗi từng phần, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — chuỗi URL hồ sơ đầy đủ, hoặc chuỗi rỗng nếu giá trị đầu vào trống hoặc chứa các lược đồ nguy hiểm.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

const profileUrl = MediaSocialUrl.get(InputSocialType.github, 'dxtmisha')
// Kết quả: 'https://github.com/dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toPrefix(value: string, item?: InputSocialItem): string | undefined`}),` — định dạng chuỗi URL bằng cách sử dụng cấu hình tiền tố và biểu thức chính quy prefixClear của mục dữ liệu nếu tiền tố được xác định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — thêm hậu tố của nền tảng vào chuỗi URL nếu chuỗi chưa kết thúc bằng hậu tố đó.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — các kiểu dữ liệu đầu vào được hỗ trợ đại diện cho tên người dùng hoặc chuỗi URL từng phần.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialUrl, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};