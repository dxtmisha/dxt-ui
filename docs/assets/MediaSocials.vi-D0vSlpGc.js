import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocials - Danh mục siêu dữ liệu và tra cứu mạng xã hội`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocials`,children:`Lớp MediaSocials`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`MediaSocials`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói. Hãy dùng `,c.jsx(n.code,{children:`MediaSocial`}),` thay thế.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocials`}),` là một `,c.jsx(n.strong,{children:`Lớp chính (Tĩnh)`}),` chịu trách nhiệm lưu trữ, lập chỉ mục và cung cấp danh mục cấu hình các mạng xã hội. Lớp này hỗ trợ tra cứu tập trung theo mã định danh với cơ chế lập chỉ mục `,c.jsx(n.code,{children:`Map`}),` lười (lazy indexing) và tích hợp với `,c.jsx(n.code,{children:`MediaSocialIcon`}),` để tự động làm phong phú các mục trả về bằng biểu tượng tùy chỉnh.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Danh mục tập trung`}),` — lưu trữ định nghĩa siêu dữ liệu đầy đủ cho hơn 35 mạng xã hội toàn cầu và khu vực (GitHub, Telegram, Instagram, WeChat, Zalo, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lập chỉ mục Map lười`}),` — tự động xây dựng chỉ mục `,c.jsx(n.code,{children:`Map`}),` trong bộ nhớ ở lần tra cứu đầu tiên giúp truy xuất O(1) tức thì theo mã mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm phong phú bằng biểu tượng tùy chỉnh`}),` — tự động gộp các biểu tượng véc-tơ tùy chỉnh đã đăng ký trong `,c.jsx(n.code,{children:`MediaSocialIcon`}),` vào đối tượng cấu hình trả về.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bất biến phòng thủ`}),` — trả về các bản sao nông (shallow copy) của phần tử cấu hình để bảo vệ tính toàn vẹn của danh mục gốc khỏi các đột biến ngoài ý muốn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện tĩnh`}),` — tất cả các thao tác được gọi trực tiếp trên lớp mà không cần khởi tạo thực thể.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`danh-mục--tra-cứu`,children:`Danh mục & Tra cứu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — trả về cấu hình mạng xã hội theo mã định danh, được làm phong phú bằng biểu tượng tùy chỉnh nếu đã đăng ký trong `,c.jsx(n.code,{children:`MediaSocialIcon`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): InputSocialList`}),` — trả về mảng danh sách tất cả các cấu hình mạng xã hội với biểu tượng tùy chỉnh đã được áp dụng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — thực hiện khởi tạo `,c.jsx(n.code,{children:`Map`}),` lười và tra cứu phần tử siêu dữ liệu thô theo mã.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh duy nhất của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị trực quan của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố URL liên kết hồ sơ người dùng (ví dụ: `,c.jsx(n.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — mẫu biểu thức chính quy chuẩn hóa để khớp hoặc loại bỏ tiền tố liên kết hồ sơ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — hậu tố URL liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — cấu hình mặt nạ nhập liệu tùy chọn cho các ô nhập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — mã biểu tượng đã được giải quyết hoặc tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — ký hiệu tiền tố của biệt danh (ví dụ: `,c.jsx(n.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — mẫu để làm sạch hoặc trích xuất giá trị biệt danh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`InputSocialItem[]`}),` — mảng các mục cấu hình mạng xã hội.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Tra cứu cấu hình của một mạng xã hội cụ thể
const github = MediaSocials.get(InputSocialType.github)
if (github) {
  console.log(github.name) // 'GitHub'
  console.log(github.prefix) // 'https://github.com/'
  console.log(github.nickname) // '@'
}

// Lấy danh sách toàn bộ các mạng xã hội được hỗ trợ
const socialList = MediaSocials.getList()
console.log(\`Số lượng mạng xã hội hỗ trợ: \${socialList.length}\`)

// Tra cứu an toàn với mã không tồn tại
const unknownNetwork = MediaSocials.get('unknown' as any)
console.log(unknownNetwork) // undefined
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};