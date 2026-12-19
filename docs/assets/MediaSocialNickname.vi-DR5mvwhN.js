import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaSocialNickname - Định dạng biệt danh và handle hồ sơ mạng xã hội`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocialnickname`,children:`Lớp MediaSocialNickname`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocialNickname`}),` là một `,c.jsx(n.strong,{children:`Lớp Chính (Tĩnh)`}),` được thiết kế để định dạng và giải quyết biệt danh (nickname) hoặc handle mạng xã hội với tiền tố đặc thù của từng nền tảng (chẳng hạn như `,c.jsx(n.code,{children:`'@'`}),` hoặc `,c.jsx(n.code,{children:`'u/'`}),`) cho hơn 35 dịch vụ được hỗ trợ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng biệt danh chuẩn`}),` — chuyển đổi tên người dùng hoặc liên kết URL hồ sơ thành handle chuẩn của nền tảng với tiền tố tương ứng (ví dụ: `,c.jsx(n.code,{children:`'@dxtmisha'`}),`, `,c.jsx(n.code,{children:`'u/dxtmisha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực handle`}),` — kiểm tra tính hợp lệ của biệt danh theo biểu thức chính quy (`,c.jsx(n.code,{children:`nicknameClear`}),`) và dọn dẹp các đường dẫn con thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn chặn trùng lặp tiền tố`}),` — xử lý an toàn các giá trị đầu vào đã chứa sẵn ký tự `,c.jsx(n.code,{children:`@`}),` đơn lẻ hoặc lặp lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất handle từ URL`}),` — trích xuất tên người dùng thuần túy trực tiếp từ URL hồ sơ đầy đủ, loại bỏ tham số truy vấn, hash và tên miền thông qua `,c.jsx(n.code,{children:`MediaSocialValue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phòng chống tiêm giao thức độc hại`}),` — ngăn chặn triệt để các giao thức nguy hiểm (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), lập tức trả về chuỗi rỗng để ngăn chặn XSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không phụ thuộc thư viện ngoài`}),` — các phép biến đổi chuỗi thuần túy, an toàn 100% trong môi trường SSR và tối ưu hóa hoàn toàn cho tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Phương thức chính để định dạng biệt danh mạng xã hội theo mã nền tảng và tên người dùng hoặc giá trị nhập vào.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh mạng xã hội (ví dụ: `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: InputSocialValue`}),` — tên người dùng, liên kết URL, chuỗi giá trị, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — biệt danh đã định dạng với tiền tố (ví dụ: `,c.jsx(n.code,{children:`'@username'`}),`), hoặc chuỗi rỗng nếu không hợp lệ hoặc nền tảng không hỗ trợ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

const nickname = MediaSocialNickname.get(InputSocialType.telegram, 'dxtmisha')
// Kết quả: '@dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClean(value: string, nicknameClear?: RegExp): string`}),` — làm sạch và kiểm tra giá trị biệt danh dựa trên biểu thức chính quy.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — các kiểu giá trị đầu vào được hỗ trợ (tên người dùng, liên kết URL, chuỗi giá trị).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialNickname, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};