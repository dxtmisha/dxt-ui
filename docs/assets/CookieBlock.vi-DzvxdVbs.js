import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/CookieBlock - Quản lý Cấp Quyền Cookie`}),`
`,c.jsx(n.h1,{id:`lớp-cookieblock`,children:`Lớp CookieBlock`}),`
`,c.jsxs(n.p,{children:[`Lớp tiện ích static dùng để định nghĩa quy luật truy cập ("kill switch" hoặc cầu dao tổng) nhắm thẳng vào quá trình hệ thống có cho phép chỉnh/sửa nội dung DOM cookie trên website hay không. Bằng cách thiết lập chuẩn khoá chặn (boolean logic), các node class lớn hơn (ví dụ Class gốc `,c.jsx(n.code,{children:`Cookie`}),`) sẽ liên tục móc và lắng nghe lệnh này trước khi tiến hành bước in/thực thi ghi data vào `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Bao gồm tích hợp chặt chẽ với `,c.jsx(n.code,{children:`ServerStorage`}),` để cách ly trạng thái giữa các yêu cầu trong SSR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chấp Nhận Quy Trình Định Mức Chung (Global Truth)`}),` — cổng tuỳ chỉnh/kiểm soát chung đối với quá trình lưu tạo/in cookie dọc toàn bộ mã lệnh ứng dụng`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn Cấu Hình Quyền Riêng Tư Đặc thù (Privacy Compliance)`}),` — một mẫu logic tuyệt vời dùng lập trình những phần banner xác nhận "Cookie Consent" (Xin quyền nạp Tracking). Người code chỉ việc nối logic nút bật class thành giá trị `,c.jsx(n.code,{children:`true`}),` đến chừng nào user chốt chấp nhận quy tắc lấy thông tin ở nút 'Đồng Ý'`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-совместимость`}),` — sử dụng `,c.jsx(n.code,{children:`ServerStorage`}),` để duy trì trạng thái chặn đáng tin cậy trong bối cảnh yêu cầu cách ly`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức-tĩnh`,children:`Phương thức tĩnh`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Bật hoặc tắt khả năng ghi cookie. Khi đặt thành `,c.jsx(n.code,{children:`true`}),`, tất cả hoạt động ghi sẽ chỉ lưu dữ liệu trong bộ nhớ, không chạm đến `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — `,c.jsx(n.code,{children:`true`}),` để chặn ghi cookie (mặc định), `,c.jsx(n.code,{children:`false`}),` để cho phép`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Trả về trạng thái chặn hiện tại. `,c.jsx(n.code,{children:`true`}),` nếu ghi cookie bị chặn`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thể-hiện`,children:`Thể hiện`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): CookieBlockInstance`}),` — Trả về thể hiện `,c.jsx(n.code,{children:`CookieBlockInstance`}),` được cô lập theo request.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`sử-dụng-cơ-bản`,children:`Sử dụng cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// Lệnh chặn khẩn cấp toàn bộ dữ liệu ghi DOM cookie
CookieBlock.set(true)

if (CookieBlock.get()) {
  console.log('Quá trình nạp DOM/ghi chép Cookie đang khoá do cài đặt phía user chưa cho quyền truy cập.')
}

// Dỡ bỏ cảnh bảo / Cấp quyền DOM in cookie (Cấu hình chuẩn của object mới)
CookieBlock.set(false)
`})}),`
`,c.jsx(n.h3,{id:`triển-khai-banner-đồng-ý`,children:`Triển khai banner đồng ý`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock, Cookie } from '@dxtmisha/functional-basic'

// Chặn cookie khi tải ứng dụng
CookieBlock.set(true)

// Sau khi người dùng đồng ý
function onCookieConsentAccepted() {
  CookieBlock.set(false)
  
  // Bây giờ có thể đặt cookie
  const theme = new Cookie('theme')
  theme.set('dark')
}
`})}),`
`,c.jsxs(n.h2,{id:`phương-thức-logic-khi-mắc-nối-với-lớp-cookie`,children:[`Phương thức logic khi mắc nối với lớp `,c.jsx(n.code,{children:`Cookie`})]}),`
`,c.jsxs(n.p,{children:[`Nhân/Bộ cấu trúc tổng của class `,c.jsx(n.code,{children:`Cookie`}),` được code giám sát nghiêm ngặt mọi lệnh do luồng chặn phát đi. Lúc biến nhị phân `,c.jsx(n.code,{children:`CookieBlock.get()`}),` bị chốt ở mode `,c.jsx(n.code,{children:`true`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ở nội bộ luồng mã, quá trình chạy vẫn ngầm hiểu là hệ thống gọi app bằng node lưu biến `,c.jsx(n.code,{children:`cookieInstance.set('value')`})]}),`
`,c.jsxs(n.li,{children:[`Tiến trình instance trực thuộc `,c.jsx(n.code,{children:`Cookie`}),` kích hoạt việc in giá trị cập nhật/ghi đè thay thế nằm vào hàng đợi của `,c.jsx(n.em,{children:`cơ sở memory ảo`}),` (internal memory)`]}),`
`,c.jsxs(n.li,{children:[`Tuyệt nhiên tại chính node instance của `,c.jsx(n.code,{children:`Cookie`}),` `,c.jsx(n.strong,{children:`hệ thống tự phát sinh quyền bác bỏ im lặng (silently refuse)`}),` đối với hàm ghi biến tĩnh `,c.jsx(n.code,{children:`document.cookie = ...`}),` tại nhánh DOM ảo lẫn DOM thật`]}),`
`]}),`
`,c.jsx(n.p,{children:`Luồng giao thức 3 buớc phía trên đáp ứng hoàn hảo hai tiêu chí tối thượng trong quy chuẩn kỹ thuật: Giúp DOM website không bị bóp băng thông khi chạy lỗi code lấy lệnh từ hệ memory chưa cấp dữ liệu (ngăn văng bug), cũng như giữ thiết lập tôn trọng chính sách truy vấn riêng tư bảo mật đĩa cứng phía Browser theo chuẩn Âu/Mỹ.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};