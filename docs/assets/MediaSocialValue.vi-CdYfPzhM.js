import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaSocialValue - Trình phân tích URL hồ sơ và trích xuất tên người dùng`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocialvalue`,children:`Lớp MediaSocialValue`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocialValue`}),` là một `,c.jsx(n.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để phân tích các liên kết hồ sơ mạng xã hội và dữ liệu người dùng nhập vào, loại bỏ tham số truy vấn, mã băm (hash), giao thức, tiền tố và hậu tố nhằm trích xuất tên người dùng (handle) chuẩn xác cho hơn 35 nền tảng được hỗ trợ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất handle an toàn`}),` — loại bỏ tên miền, lược đồ giao thức, tiền tố www, cổng mạng (port) và dấu gạch chéo cuối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm sạch tham số và hash`}),` — tự động loại bỏ tham số truy vấn URL (`,c.jsx(n.code,{children:`?query=...`}),`) và đoạn neo (`,c.jsx(n.code,{children:`#hash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phòng chống chèn giao thức độc hại`}),` — ngay lập tức chặn các giao thức URL nguy hiểm (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),`, `,c.jsx(n.code,{children:`vbscript:`}),`), trả về chuỗi rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa theo nền tảng`}),` — áp dụng biểu thức chính quy (`,c.jsx(n.code,{children:`prefixClear`}),`) và hậu tố hồ sơ (`,c.jsx(n.code,{children:`suffix`}),`) riêng biệt của từng mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tĩnh và đồng hình (Isomorphic)`}),` — các hàm thuần túy không có phụ thuộc bên ngoài, an toàn 100% khi kết xuất phía máy chủ (SSR), hỗ trợ đầy đủ tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Phương thức chính để trích xuất tên người dùng hoặc định danh hồ sơ từ URL đầy đủ hoặc chuỗi người dùng nhập.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh mạng xã hội (ví dụ: `,c.jsx(n.code,{children:`'github'`}),`, `,c.jsx(n.code,{children:`'telegram'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — URL hồ sơ đầy đủ, chuỗi tên người dùng, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — tên người dùng hoặc giá trị đã được làm sạch, hoặc chuỗi rỗng nếu không hợp lệ hoặc chứa mã nguy hiểm.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

const username = MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// Kết quả: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`getbyitem`,children:c.jsx(n.code,{children:`getByItem`})}),`
`,c.jsx(n.p,{children:`Trích xuất tên người dùng sạch trực tiếp bằng cách sử dụng đối tượng cấu hình nền tảng đã tìm thấy (tránh tìm kiếm lặp lại theo mã).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: InputSocialItem | undefined`}),` — đối tượng cấu hình mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: InputSocialValue`}),` — URL hồ sơ đầy đủ, chuỗi tên người dùng, số, null hoặc undefined.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — tên người dùng hoặc giá trị đã được làm sạch.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, MediaSocials, InputSocialType } from '@dxtmisha/media'

const item = MediaSocials.get(InputSocialType.github)
const username = MediaSocialValue.getByItem(item, 'https://github.com/dxtmisha')
// Kết quả: 'dxtmisha'
`})}),`
`,c.jsx(n.h3,{id:`quy-trình-xử-lý-nội-bộ`,children:`Quy trình xử lý nội bộ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toAt(value: string): string`}),` — loại bỏ các ký tự `,c.jsx(n.code,{children:`@`}),` ở đầu chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toClearUrl(url: InputSocialValue): string`}),` — loại bỏ giao thức, www, cổng mạng, tham số truy vấn, hash và chặn các giao thức độc hại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toPrefix(value: string, prefixClear?: RegExp): string`}),` — loại bỏ tiền tố URL của nền tảng dựa trên mẫu biểu thức chính quy đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toQueryOrHash(value: string): string`}),` — loại bỏ tham số truy vấn (`,c.jsx(n.code,{children:`?`}),`) và đoạn băm (`,c.jsx(n.code,{children:`#`}),`) khỏi URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSlash(value: string): string`}),` — loại bỏ các dấu gạch chéo ở cuối chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static toSuffix(value: string, suffix?: string): string`}),` — loại bỏ hậu tố đặc thù của nền tảng ở cuối chuỗi nếu khớp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialvalue`,children:`InputSocialValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | number | null | undefined`}),` — các kiểu dữ liệu đầu vào được hỗ trợ đại diện cho URL hồ sơ hoặc tên người dùng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocialValue, InputSocialType } from '@dxtmisha/media'

// Trích xuất tên người dùng từ URL hồ sơ tiêu chuẩn
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha')
// -> 'dxtmisha'

// Loại bỏ tham số truy vấn và đoạn neo
MediaSocialValue.get(InputSocialType.github, 'https://github.com/dxtmisha?tab=repositories#readme')
// -> 'dxtmisha'

// Xử lý các liên kết có chứa số cổng
MediaSocialValue.get(InputSocialType.github, 'https://github.com:443/dxtmisha')
// -> 'dxtmisha'

// Làm sạch ký tự @ ở đầu
MediaSocialValue.get(InputSocialType.telegram, '@dxtmisha')
// -> 'dxtmisha'

// Giữ nguyên kiểu chữ hoa/thường cho các nền tảng phân biệt
MediaSocialValue.get(InputSocialType.github, 'https://github.com/DxTMiShA')
// -> 'DxTMiShA'

// Chặn các giao thức URL nguy hiểm
MediaSocialValue.get(InputSocialType.github, 'javascript:alert(1)')
// -> ''

// Trả về chuỗi rỗng khi chỉ cung cấp tên miền
MediaSocialValue.get(InputSocialType.github, 'https://github.com/')
// -> ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};