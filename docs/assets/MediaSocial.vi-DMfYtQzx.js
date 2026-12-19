import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Classes/MediaSocial - Hồ sơ mạng xã hội và URL`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocial`,children:`Lớp MediaSocial`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocial`}),` là một `,c.jsx(n.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để quản lý cấu hình các mạng xã hội, tạo liên kết hồ sơ người dùng, trích xuất tên người dùng (handle), và quản lý biểu tượng tùy chỉnh cho hơn 35 nền tảng được hỗ trợ.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Danh mục mạng xã hội tích hợp`}),` — hỗ trợ sẵn hơn 35 mạng xã hội toàn cầu và khu vực (như GitHub, Telegram, LinkedIn, X, WeChat, Zalo).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo URL hồ sơ cá nhân`}),` — tự động xây dựng liên kết hồ sơ chuẩn từ tên người dùng hoặc handle (`,c.jsx(n.code,{children:`getUrl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất tên người dùng`}),` — phân tích liên kết hồ sơ đầy đủ để trích xuất handle một cách an toàn bằng cách loại bỏ tiền tố và hậu tố (`,c.jsx(n.code,{children:`getValue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ biểu tượng tùy chỉnh`}),` — tự động làm giàu dữ liệu phần tử mạng xã hội với biểu tượng vector tùy chỉnh thông qua `,c.jsx(n.code,{children:`MediaSocialIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện tĩnh tiện lợi`}),` — thực thi mọi tác vụ trực tiếp trên lớp mà không cần khởi tạo đối tượng thủ công.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`quản-lý-url-và-giá-trị`,children:`Quản lý URL và giá trị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNickname(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — trả về biệt danh đã định dạng với tiền tố (ví dụ: `,c.jsx(n.code,{children:`'@username'`}),`) hoặc chuỗi rỗng nếu nền tảng không hỗ trợ biệt danh hoặc giá trị không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getUrl(code: InputSocialTypeValue, value: InputSocialValue): string`}),` — xây dựng URL hồ sơ đầy đủ từ tên người dùng hoặc chuỗi giá trị dựa trên tiền tố và hậu tố đã cấu hình của nền tảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getValue(code: InputSocialTypeValue, url: InputSocialValue): string`}),` — trích xuất tên người dùng hoặc handle gốc từ một URL hồ sơ đầy đủ bằng cách loại bỏ tiền tố, truy vấn, hash và hậu tố.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`danh-mục--truy-xuất-dữ-liệu`,children:`Danh mục & Truy xuất dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — trả về cấu hình của mạng xã hội theo mã định danh, kết hợp với biểu tượng tùy chỉnh từ `,c.jsx(n.code,{children:`MediaSocialIcon`}),` nếu đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — trả về mảng đầy đủ cấu hình của tất cả các mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`biểu-tượng-tùy-chỉnh`,children:`Biểu tượng tùy chỉnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcon(code: InputSocialTypeValue, icon: string): typeof MediaSocial`}),` — đăng ký một chuỗi biểu tượng hoặc mã SVG cho mạng xã hội cụ thể thông qua `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Trả về lớp để gọi phương thức nối tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addIcons(icons: InputSocialIcons): typeof MediaSocial`}),` — đăng ký hàng loạt nhiều biểu tượng tùy chỉnh từ một từ điển thông qua `,c.jsx(n.code,{children:`MediaSocialIcon`}),`. Trả về lớp để gọi phương thức nối tiếp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh duy nhất của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị trực quan của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố URL cho liên kết hồ sơ người dùng (ví dụ: `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — biểu thức chính quy chuẩn hóa để khớp hoặc xóa tiền tố URL hồ sơ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — hậu tố URL cho liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — cấu hình mặt nạ nhập liệu tùy chọn cho trường biểu mẫu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — tên biểu tượng hoặc mã SVG của biểu tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — ký tự hoặc chuỗi tiền tố biệt danh (ví dụ: `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — biểu thức chính quy để trích xuất hoặc làm sạch biệt danh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — từ điển ánh xạ mã mạng xã hội với chuỗi biểu tượng hoặc định danh biểu tượng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaSocial, InputSocialType } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};