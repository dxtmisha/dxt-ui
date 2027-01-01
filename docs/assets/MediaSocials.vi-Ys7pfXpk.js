import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocials - Danh mục siêu dữ liệu và tra cứu mạng xã hội`}),`
`,c.jsx(t.h1,{id:`lớp-mediasocials`,children:`Lớp MediaSocials`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`MediaSocials`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói. Hãy dùng `,c.jsx(t.code,{children:`MediaSocial`}),` thay thế.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`MediaSocials`}),` là một `,c.jsx(t.strong,{children:`Lớp chính (Tĩnh)`}),` chịu trách nhiệm lưu trữ, lập chỉ mục và cung cấp danh mục cấu hình các mạng xã hội. Lớp này hỗ trợ tra cứu tập trung theo mã định danh với cơ chế lập chỉ mục `,c.jsx(t.code,{children:`Map`}),` lười (lazy indexing) và tích hợp với `,c.jsx(t.code,{children:`MediaSocialIcon`}),` để tự động làm phong phú các mục trả về bằng biểu tượng tùy chỉnh.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Danh mục tập trung`}),` — lưu trữ định nghĩa siêu dữ liệu đầy đủ cho hơn 35 mạng xã hội toàn cầu và khu vực (GitHub, Telegram, Instagram, WeChat, Zalo, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lập chỉ mục Map lười`}),` — tự động xây dựng chỉ mục `,c.jsx(t.code,{children:`Map`}),` trong bộ nhớ ở lần tra cứu đầu tiên giúp truy xuất O(1) tức thì theo mã mạng xã hội.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm phong phú bằng biểu tượng tùy chỉnh`}),` — tự động gộp các biểu tượng véc-tơ tùy chỉnh đã đăng ký trong `,c.jsx(t.code,{children:`MediaSocialIcon`}),` vào đối tượng cấu hình trả về.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bất biến phòng thủ`}),` — trả về các bản sao nông (shallow copy) của phần tử cấu hình để bảo vệ tính toàn vẹn của danh mục gốc khỏi các đột biến ngoài ý muốn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — tất cả các thao tác được gọi trực tiếp trên lớp mà không cần khởi tạo thực thể.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`danh-mục--tra-cứu`,children:`Danh mục & Tra cứu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — trả về cấu hình mạng xã hội theo mã định danh, được làm phong phú bằng biểu tượng tùy chỉnh nếu đã đăng ký trong `,c.jsx(t.code,{children:`MediaSocialIcon`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không tìm thấy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): InputSocialList`}),` — trả về mảng danh sách tất cả các cấu hình mạng xã hội với biểu tượng tùy chỉnh đã được áp dụng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bổ-trợ-nội-bộ`,children:`Phương thức bổ trợ nội bộ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static find(code: InputSocialTypeValue): InputSocialItem | undefined`}),` — thực hiện khởi tạo `,c.jsx(t.code,{children:`Map`}),` lười và tra cứu phần tử siêu dữ liệu thô theo mã.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(t.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: InputSocialTypeValue`}),` — mã định danh duy nhất của mạng xã hội.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên hiển thị trực quan của mạng xã hội.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố URL liên kết hồ sơ người dùng (ví dụ: `,c.jsx(t.code,{children:`'https://github.com/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefixClear?: RegExp`}),` — mẫu biểu thức chính quy chuẩn hóa để khớp hoặc loại bỏ tiền tố liên kết hồ sơ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string`}),` — hậu tố URL liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask?: Mask`}),` — cấu hình mặt nạ nhập liệu tùy chọn cho các ô nhập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — mã biểu tượng đã được giải quyết hoặc tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nickname?: string`}),` — ký hiệu tiền tố của biệt danh (ví dụ: `,c.jsx(t.code,{children:`'@'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nicknameClear?: RegExp`}),` — mẫu để làm sạch hoặc trích xuất giá trị biệt danh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsociallist`,children:`InputSocialList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`InputSocialItem[]`}),` — mảng các mục cấu hình mạng xã hội.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(t.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(t.code,{children:`alipay`}),`, `,c.jsx(t.code,{children:`baidu`}),`, `,c.jsx(t.code,{children:`dingtalk`}),`, `,c.jsx(t.code,{children:`discord`}),`, `,c.jsx(t.code,{children:`douyin`}),`, `,c.jsx(t.code,{children:`dzen`}),`, `,c.jsx(t.code,{children:`facebook`}),`, `,c.jsx(t.code,{children:`github`}),`, `,c.jsx(t.code,{children:`gitlab`}),`, `,c.jsx(t.code,{children:`habr`}),`, `,c.jsx(t.code,{children:`instagram`}),`, `,c.jsx(t.code,{children:`line`}),`, `,c.jsx(t.code,{children:`linkedin`}),`, `,c.jsx(t.code,{children:`medium`}),`, `,c.jsx(t.code,{children:`messenger`}),`, `,c.jsx(t.code,{children:`ok`}),`, `,c.jsx(t.code,{children:`pinterest`}),`, `,c.jsx(t.code,{children:`qq`}),`, `,c.jsx(t.code,{children:`reddit`}),`, `,c.jsx(t.code,{children:`skype`}),`, `,c.jsx(t.code,{children:`snapchat`}),`, `,c.jsx(t.code,{children:`telegram`}),`, `,c.jsx(t.code,{children:`tiktok`}),`, `,c.jsx(t.code,{children:`tumblr`}),`, `,c.jsx(t.code,{children:`twitter`}),`, `,c.jsx(t.code,{children:`viber`}),`, `,c.jsx(t.code,{children:`vk`}),`, `,c.jsx(t.code,{children:`wechat`}),`, `,c.jsx(t.code,{children:`weibo`}),`, `,c.jsx(t.code,{children:`whatsapp`}),`, `,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`xiaohongshu`}),`, `,c.jsx(t.code,{children:`youtube`}),`, `,c.jsx(t.code,{children:`zalo`}),`, `,c.jsx(t.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(t.h3,{id:`inputsocialtypevalue`,children:`InputSocialTypeValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:"${InputSocialType} | InputSocialType"}),` — kiểu kết hợp chuỗi hoặc enum của các mã mạng xã hội được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};