import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocial - Hồ sơ mạng xã hội và URL`}),`
`,c.jsx(t.h1,{id:`lớp-mediasocial`,children:`Lớp MediaSocial`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaSocial`}),` là một `,c.jsx(t.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để quản lý cấu hình các mạng xã hội, tạo liên kết hồ sơ người dùng, trích xuất tên người dùng (handle), và quản lý biểu tượng tùy chỉnh cho hơn 35 nền tảng được hỗ trợ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Danh mục mạng xã hội tích hợp`}),` — hỗ trợ sẵn hơn 35 mạng xã hội toàn cầu và khu vực (như GitHub, Telegram, LinkedIn, X, WeChat, Zalo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo URL hồ sơ cá nhân`}),` — tự động xây dựng liên kết hồ sơ chuẩn từ tên người dùng hoặc handle (`,c.jsx(t.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất tên người dùng`}),` — phân tích liên kết hồ sơ đầy đủ để trích xuất handle một cách an toàn bằng cách loại bỏ tiền tố và hậu tố (`,c.jsx(t.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ biểu tượng tùy chỉnh`}),` — tự động làm giàu dữ liệu phần tử mạng xã hội với biểu tượng vector tùy chỉnh thông qua `,c.jsx(t.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh tiện lợi`}),` — thực thi mọi tác vụ trực tiếp trên lớp mà không cần khởi tạo đối tượng thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`quản-lý-url-và-giá-trị`,children:`Quản lý URL và giá trị`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — trả về biệt danh đã định dạng với tiền tố (ví dụ: `,c.jsx(t.code,{children:`'@username'`}),`) hoặc chuỗi rỗng nếu nền tảng không hỗ trợ biệt danh hoặc giá trị không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — xây dựng URL hồ sơ đầy đủ từ tên người dùng hoặc chuỗi giá trị dựa trên tiền tố và hậu tố đã cấu hình của nền tảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — trích xuất tên người dùng hoặc handle gốc từ một URL hồ sơ đầy đủ bằng cách loại bỏ tiền tố, truy vấn, hash và hậu tố.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`danh-mục--truy-xuất-dữ-liệu`,children:`Danh mục & Truy xuất dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — trả về cấu hình của mạng xã hội theo mã định danh, kết hợp với biểu tượng tùy chỉnh từ `,c.jsx(t.code,{children:`MediaSocialIcon`}),` nếu đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — trả về mảng đầy đủ cấu hình của tất cả các mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`biểu-tượng-tùy-chỉnh`,children:`Biểu tượng tùy chỉnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — đăng ký một chuỗi biểu tượng hoặc mã SVG cho mạng xã hội cụ thể thông qua `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Trả về lớp để gọi phương thức nối tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — đăng ký hàng loạt nhiều biểu tượng tùy chỉnh từ một từ điển thông qua `,c.jsx(t.code,{children:`MediaSocialIcon`}),`. Trả về lớp để gọi phương thức nối tiếp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — mã định danh duy nhất của mạng xã hội.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên hiển thị trực quan của mạng xã hội.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố URL cho liên kết hồ sơ người dùng (ví dụ: `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — biểu thức chính quy chuẩn hóa để khớp hoặc xóa tiền tố URL hồ sơ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — hậu tố URL cho liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — cấu hình mặt nạ nhập liệu tùy chọn cho trường biểu mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — tên biểu tượng hoặc mã SVG của biểu tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — ký tự hoặc chuỗi tiền tố biệt danh (ví dụ: `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — biểu thức chính quy để trích xuất hoặc làm sạch biệt danh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Partial<Record<InputSocialType, string>>`}),` — từ điển ánh xạ mã mạng xã hội với chuỗi biểu tượng hoặc định danh biểu tượng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

// Xây dựng liên kết hồ sơ đầy đủ từ tên người dùng
const profileUrl = MediaSocial.getUrl(InputSocialType.github, 'dxtmisha')
// Kết quả: 'https://github.com/dxtmisha'

// Trích xuất tên người dùng từ liên kết đầy đủ
const username = MediaSocial.getValue(InputSocialType.telegram, 'https://t.me/dxtmisha')
// Kết quả: 'dxtmisha'

// Định dạng biệt danh với tiền tố
const nickname = MediaSocial.getNickname(InputSocialType.instagram, 'dxtmisha')
// Kết quả: '@dxtmisha'

// Lấy thông tin cấu hình của nền tảng
const githubConfig = MediaSocial.get(InputSocialType.github)
console.log(githubConfig?.name) // 'GitHub'
console.log(githubConfig?.prefix) // 'https://github.com/'

// Đăng ký biểu tượng tùy chỉnh trực tiếp qua MediaSocial (ủy nhiệm cho MediaSocialIcon)
MediaSocial
  .addIcon(InputSocialType.telegram, '<svg class="custom-tg">...</svg>')
  .addIcons({
    [InputSocialType.github]: '<svg class="custom-gh">...</svg>'
  })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};