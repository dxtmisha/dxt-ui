import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/media/Classes/MediaSocialIcon - Sổ đăng ký biểu tượng véc-tơ mạng xã hội tùy chỉnh`}),`
`,c.jsx(n.h1,{id:`lớp-mediasocialicon`,children:`Lớp MediaSocialIcon`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`MediaSocialIcon`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/media`}),` và không được gói export, nên không thể import từ gói. Hãy dùng `,c.jsx(n.code,{children:`MediaSocial`}),` thay thế.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`MediaSocialIcon`}),` là một `,c.jsx(n.strong,{children:`Lớp chính (Tĩnh)`}),` được thiết kế để quản lý việc đăng ký, lưu trữ, giải quyết và áp dụng các biểu tượng véc-tơ SVG tùy chỉnh cho mạng xã hội. Lớp này đóng vai trò như một sổ đăng ký biểu tượng tập trung được `,c.jsx(n.code,{children:`MediaSocials`}),` và `,c.jsx(n.code,{children:`MediaSocial`}),` sử dụng để ghi đè các biểu tượng mặc định của nền tảng trong toàn bộ hệ thống thiết kế.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sổ đăng ký cách ly nguyên mẫu`}),` — lưu trữ các biểu tượng SVG tùy chỉnh trong từ điển được khởi tạo bằng `,c.jsx(n.code,{children:`Object.create(null)`}),`, giúp loại trừ hoàn toàn các lỗ hổng ô nhiễm nguyên mẫu (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gọi chuỗi phương thức (Method Chaining)`}),` — các phương thức `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),` và `,c.jsx(n.code,{children:`reset`}),` trả về `,c.jsx(n.code,{children:`typeof MediaSocialIcon`}),`, cho phép thực hiện nhiều thao tác nối tiếp một cách ngắn gọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký đơn lẻ và hàng loạt`}),` — hỗ trợ thêm từng biểu tượng với tính năng tự động cắt tỉa khoảng trắng (`,c.jsx(n.code,{children:`add`}),`) hoặc nhập toàn bộ từ điển biểu tượng cùng lúc (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm phong phú mục dữ liệu`}),` — tự động gán biểu tượng véc-tơ đã đăng ký vào các đối tượng cấu hình mạng xã hội thông qua phương thức `,c.jsx(n.code,{children:`toItem()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa không chi phí`}),` — cờ trạng thái nội bộ `,c.jsx(n.code,{children:`hasCustomIcons`}),` đảm bảo thời gian trả về O(1) tức thì mà không gây hao phí tài nguyên khi sổ đăng ký còn trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý trạng thái an toàn`}),` — hỗ trợ xóa biểu tượng của một mạng xã hội cụ thể (`,c.jsx(n.code,{children:`remove`}),`) và đặt lại toàn bộ sổ đăng ký (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phụ thuộc bên ngoài`}),` — mã thuần đồng hình (isomorphic), an toàn 100% khi kết xuất phía máy chủ (SSR).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`sổ-đăng-ký--quản-lý`,children:`Sổ đăng ký & Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<InputSocialIcons>`}),` — trả về bản sao từ điển chỉ đọc của tất cả các biểu tượng tùy chỉnh đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: InputSocialTypeValue): boolean`}),` — kiểm tra xem biểu tượng tùy chỉnh đã được đăng ký cho mã mạng xã hội tương ứng hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: InputSocialTypeValue): string | undefined`}),` — trả về chuỗi mã biểu tượng SVG tùy chỉnh theo mã mạng xã hội, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu chưa đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: InputSocialTypeValue, icon: string): typeof MediaSocialIcon`}),` — đăng ký biểu tượng véc-tơ tùy chỉnh (với tính năng tự động cắt tỉa khoảng trắng). Trả về hàm khởi tạo của lớp để hỗ trợ gọi chuỗi phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: InputSocialIcons): typeof MediaSocialIcon`}),` — đăng ký hàng loạt biểu tượng từ một từ điển. Trả về hàm khởi tạo của lớp để hỗ trợ gọi chuỗi phương thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: InputSocialTypeValue): boolean`}),` — xóa biểu tượng tùy chỉnh theo mã mạng xã hội, trả về `,c.jsx(n.code,{children:`true`}),` nếu biểu tượng tồn tại và đã được xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaSocialIcon`}),` — đặt lại và xóa toàn bộ các biểu tượng tùy chỉnh đã đăng ký. Trả về hàm khởi tạo của lớp để hỗ trợ gọi chuỗi phương thức.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`chuyển-đổi-mục-dữ-liệu`,children:`Chuyển đổi mục dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<Mask = unknown>(item: InputSocialItem<Mask>): InputSocialItem<Mask>`}),` — làm phong phú đối tượng cấu hình mạng xã hội bằng biểu tượng véc-tơ tùy chỉnh đã đăng ký, trả về một bản sao nông của đối tượng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`inputsocialicons`,children:`InputSocialIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Partial<Record<InputSocialType, string>>`}),` — từ điển ánh xạ các mã mạng xã hội tới chuỗi mã SVG hoặc tên biểu tượng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialitemmask--unknown`,children:c.jsx(n.code,{children:`InputSocialItem<Mask = unknown>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: InputSocialTypeValue`}),` — mã định danh duy nhất của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — tên hiển thị của mạng xã hội.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — mã biểu tượng đã giải quyết hoặc tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố URL liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefixClear?: RegExp`}),` — mẫu biểu thức chính quy chuẩn hóa để tìm tiền tố.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string`}),` — hậu tố URL liên kết hồ sơ người dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask?: Mask`}),` — cấu hình mặt nạ nhập liệu tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nickname?: string`}),` — tiền tố hoặc ký hiệu biệt danh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nicknameClear?: RegExp`}),` — mẫu để làm sạch hoặc trích xuất biệt danh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`inputsocialtype`,children:`InputSocialType`}),`
`,c.jsxs(n.p,{children:[`Enum các mã mạng xã hội được hỗ trợ: `,c.jsx(n.code,{children:`alipay`}),`, `,c.jsx(n.code,{children:`baidu`}),`, `,c.jsx(n.code,{children:`dingtalk`}),`, `,c.jsx(n.code,{children:`discord`}),`, `,c.jsx(n.code,{children:`douyin`}),`, `,c.jsx(n.code,{children:`dzen`}),`, `,c.jsx(n.code,{children:`facebook`}),`, `,c.jsx(n.code,{children:`github`}),`, `,c.jsx(n.code,{children:`gitlab`}),`, `,c.jsx(n.code,{children:`habr`}),`, `,c.jsx(n.code,{children:`instagram`}),`, `,c.jsx(n.code,{children:`line`}),`, `,c.jsx(n.code,{children:`linkedin`}),`, `,c.jsx(n.code,{children:`medium`}),`, `,c.jsx(n.code,{children:`messenger`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`pinterest`}),`, `,c.jsx(n.code,{children:`qq`}),`, `,c.jsx(n.code,{children:`reddit`}),`, `,c.jsx(n.code,{children:`skype`}),`, `,c.jsx(n.code,{children:`snapchat`}),`, `,c.jsx(n.code,{children:`telegram`}),`, `,c.jsx(n.code,{children:`tiktok`}),`, `,c.jsx(n.code,{children:`tumblr`}),`, `,c.jsx(n.code,{children:`twitter`}),`, `,c.jsx(n.code,{children:`viber`}),`, `,c.jsx(n.code,{children:`vk`}),`, `,c.jsx(n.code,{children:`wechat`}),`, `,c.jsx(n.code,{children:`weibo`}),`, `,c.jsx(n.code,{children:`whatsapp`}),`, `,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`xiaohongshu`}),`, `,c.jsx(n.code,{children:`youtube`}),`, `,c.jsx(n.code,{children:`zalo`}),`, `,c.jsx(n.code,{children:`zhihu`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { InputSocialType } from '@dxtmisha/media'

// Đăng ký các biểu tượng tùy chỉnh với chuỗi phương thức
MediaSocialIcon
  .reset()
  .add(InputSocialType.github, '<svg class="custom-gh">...</svg>')
  .addList({
    [InputSocialType.telegram]: '<svg class="custom-tg">...</svg>',
    [InputSocialType.instagram]: '<svg class="custom-ig">...</svg>'
  })

// Kiểm tra sự tồn tại và lấy chuỗi biểu tượng
if (MediaSocialIcon.has(InputSocialType.github)) {
  const iconMarkup = MediaSocialIcon.get(InputSocialType.github)
  console.log(iconMarkup)
}

// Lấy ảnh chụp bản sao của toàn bộ các biểu tượng tùy chỉnh đã đăng ký
const allIcons = MediaSocialIcon.icons
console.log(Object.keys(allIcons))

// Xóa một biểu tượng cụ thể
MediaSocialIcon.remove(InputSocialType.github)

// Đặt lại toàn bộ biểu tượng đã đăng ký
MediaSocialIcon.reset()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};