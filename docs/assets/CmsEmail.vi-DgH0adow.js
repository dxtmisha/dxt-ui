import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsEmail - Gửi email (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsemail`,children:`Lớp CmsEmail`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsEmail`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để gửi email qua các trình cung cấp bên ngoài (SMTP, Resend, SendGrid, AWS SES, v.v.). Lớp tuân theo cùng mẫu thiết kế với `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),` và `,c.jsx(n.code,{children:`CmsPassword`}),`: khi chưa cấu hình provider hoặc listener qua `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` không gây tác dụng phụ và trả về `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định an toàn (no-op)`}),` — trả về `,c.jsx(n.code,{children:`{ sent: false }`}),` mà không ném lỗi khi chưa cấu hình (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ truyền provider trực tiếp (một lần chuẩn hóa)`}),` — chấp nhận trực tiếp instance `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` (gọi thẳng `,c.jsx(n.code,{children:`provider.send()`}),` không lặp chuẩn hóa) hoặc callback `,c.jsx(n.code,{children:`CmsEmailSendListener`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra & bảo vệ header đầy đủ`}),` — xác thực địa chỉ email, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`/`,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),` và chặn ký tự điều khiển `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` qua `,c.jsx(n.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái kênh độc lập`}),` — giữ tham chiếu `,c.jsx(n.code,{children:`provider`}),` tĩnh riêng biệt, hoàn toàn tách khỏi `,c.jsx(n.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(n.h4,{id:`cmsemailisconfigured`,children:c.jsx(n.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(n.p,{children:`Kiểm tra đã đăng ký email provider hoặc callback gửi hay chưa.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu đã cấu hình, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email transport đã sẵn sàng')
}
`})}),`
`,c.jsx(n.h4,{id:`cmsemailreset`,children:c.jsx(n.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(n.p,{children:`Đặt lại provider/listener gửi email và địa chỉ gửi mặc định về trạng thái không hoạt động.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmsemailinit`,children:c.jsx(n.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký trực tiếp instance email provider (chỉ chuẩn hóa một lần khi không truyền `,c.jsx(n.code,{children:`defaultFrom`}),`) hoặc callback gửi tùy chỉnh kèm địa chỉ người gửi mặc định. Truyền `,c.jsx(n.code,{children:`undefined`}),` sẽ đưa kênh về trạng thái không hoạt động.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — instance provider hoặc hàm callback gửi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — địa chỉ email người gửi mặc định tùy chọn (bọc provider nếu truyền kèm để ghi đè `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`typeof CmsEmail`}),` — tham chiếu lớp `,c.jsx(n.code,{children:`CmsEmail`}),` để gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

// 1. Đăng ký callback listener kèm người gửi mặc định
CmsEmail.init(
  async (message) => {
    const id = await mailer.send(message)
    return { sent: true, id, provider: 'smtp' }
  },
  'noreply@example.com'
)

// 2. Đăng ký trực tiếp provider CmsEmailAbstract (chuẩn hóa một lần)
CmsEmail.init(emailProvider)

// 3. Hoặc cấu hình qua initCmsApi()
await initCmsApi({ email: emailProvider })
`})}),`
`,c.jsx(n.h3,{id:`gửi-email`,children:`Gửi email`}),`
`,c.jsx(n.h4,{id:`cmsemailsend`,children:c.jsx(n.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra, chuẩn hóa và gửi email thông qua provider hoặc listener đã cấu hình. Trả về `,c.jsx(n.code,{children:`{ sent: false }`}),` an toàn khi chưa cấu hình.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsEmailMessage`}),` — dữ liệu email cần gửi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Đặt lại mật khẩu',
  text: 'Sử dụng liên kết này để đặt lại mật khẩu.',
  html: '<p>Sử dụng liên kết này để đặt lại mật khẩu.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsemailmessage`,children:c.jsx(n.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — địa chỉ hoặc danh sách người nhận.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — địa chỉ người gửi tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subject: string`}),` — tiêu đề bắt buộc không rỗng, không chứa `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — nội dung văn bản thuần (cần ít nhất `,c.jsx(n.code,{children:`text`}),` hoặc `,c.jsx(n.code,{children:`html`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`html?: string`}),` — nội dung HTML tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cc?: string | readonly string[]`}),` — danh sách CC tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bcc?: string | readonly string[]`}),` — danh sách BCC tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replyTo?: string`}),` — địa chỉ trả lời tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — tệp đính kèm tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm thông báo logic tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — metadata tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(n.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Cùng các trường như `,c.jsx(n.code,{children:`CmsEmailMessage`}),`, với `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc?`}),`, `,c.jsx(n.code,{children:`bcc?`}),` đã chuẩn hóa và loại trùng thành `,c.jsx(n.code,{children:`string[]`}),`, `,c.jsx(n.code,{children:`group`}),` dạng `,c.jsx(n.code,{children:`string | undefined`}),` và `,c.jsx(n.code,{children:`metadata`}),` đã làm sạch.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsemailsendlistener`,children:c.jsx(n.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — chữ ký callback gửi email đã chuẩn hóa.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};