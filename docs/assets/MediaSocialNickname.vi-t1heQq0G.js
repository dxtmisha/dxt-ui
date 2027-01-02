import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocialNickname - Định dạng biệt danh và handle hồ sơ mạng xã hội`}),`
`,c.jsx(t.h1,{id:`lớp-mediasocialnickname`,children:`Lớp MediaSocialNickname`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaSocialNickname`}),` là một `,c.jsx(t.strong,{children:`Lớp Chính (Tĩnh)`}),` được thiết kế để định dạng và giải quyết biệt danh (nickname) hoặc handle mạng xã hội với tiền tố đặc thù của từng nền tảng (chẳng hạn như `,c.jsx(t.code,{children:`'@'`}),` hoặc `,c.jsx(t.code,{children:`'u/'`}),`) cho hơn 35 dịch vụ được hỗ trợ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng biệt danh chuẩn`}),` — chuyển đổi tên người dùng hoặc liên kết URL hồ sơ thành handle chuẩn của nền tảng với tiền tố tương ứng (ví dụ: `,c.jsx(t.code,{children:`'@dxtmisha'`}),`, `,c.jsx(t.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực handle`}),` — kiểm tra tính hợp lệ của biệt danh theo biểu thức chính quy (`,c.jsx(t.code,{children:`nicknameClear`}),`) và dọn dẹp các đường dẫn con thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngăn chặn trùng lặp tiền tố`}),` — xử lý an toàn các giá trị đầu vào đã chứa sẵn ký tự `,c.jsx(t.code,{children:`@`}),` đơn lẻ hoặc lặp lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất handle từ URL`}),` — trích xuất tên người dùng thuần túy trực tiếp từ URL hồ sơ đầy đủ, loại bỏ tham số truy vấn, hash và tên miền thông qua `,c.jsx(t.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phòng chống tiêm giao thức độc hại`}),` — ngăn chặn triệt để các giao thức nguy hiểm (`,c.jsx(t.code,{children:`javascript:`}),`, `,c.jsx(t.code,{children:`data:`}),`, `,c.jsx(t.code,{children:`vbscript:`}),`), lập tức trả về chuỗi rỗng để ngăn chặn XSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không phụ thuộc thư viện ngoài`}),` — các phép biến đổi chuỗi thuần túy, an toàn 100% trong môi trường SSR và tối ưu hóa hoàn toàn cho tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Phương thức chính để định dạng biệt danh mạng xã hội theo mã nền tảng và tên người dùng hoặc giá trị nhập vào.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — mã định danh mạng xã hội (ví dụ: `,c.jsx(t.code,{children:`'github'`}),`, `,c.jsx(t.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: InputSocialValue`}),` — tên người dùng, liên kết URL, chuỗi giá trị, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`string`}),` — biệt danh đã định dạng với tiền tố (ví dụ: `,c.jsx(t.code,{children:`'@username'`}),`), hoặc chuỗi rỗng nếu không hợp lệ hoặc nền tảng không hỗ trợ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Kết quả: '@dxtmisha'
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — làm sạch và kiểm tra giá trị biệt danh dựa trên biểu thức chính quy.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | number | null | undefined`}),` — các kiểu giá trị đầu vào được hỗ trợ (tên người dùng, liên kết URL, chuỗi giá trị).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

// Định dạng biệt danh với tiền tố @
MediaSocialNickname.get(InputSocialType.instagram, 'dxtmisha')
// -> '@dxtmisha'

// Trích xuất biệt danh trực tiếp từ URL hồ sơ đầy đủ
MediaSocialNickname.get(InputSocialType.telegram, 'https://t.me/dxtmisha')
// -> '@dxtmisha'

// Xử lý tiền tố đặc thù theo nền tảng (Reddit sử dụng 'u/')
MediaSocialNickname.get(InputSocialType.reddit, 'dxtmisha')
// -> 'u/dxtmisha'

// Ngăn ngừa trùng lặp ký hiệu @
MediaSocialNickname.get(InputSocialType.telegram, '@dxtmisha')
// -> '@dxtmisha'

// Trả về chuỗi rỗng cho các nền tảng không hỗ trợ biệt danh
MediaSocialNickname.get(InputSocialType.whatsapp, '+1234567890')
// -> ''

// Ngăn chặn các giao thức nguy hiểm
MediaSocialNickname.get(InputSocialType.instagram, 'javascript:alert(1)')
// -> ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};