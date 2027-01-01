import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsEmail - Gửi email (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsemail`,children:`Lớp CmsEmail`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsEmail`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để gửi email qua các trình cung cấp bên ngoài (SMTP, Resend, SendGrid, AWS SES, v.v.). Lớp tuân theo cùng mẫu thiết kế với `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),` và `,c.jsx(t.code,{children:`CmsPassword`}),`: khi chưa cấu hình provider hoặc listener qua `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` không gây tác dụng phụ và trả về `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định an toàn (no-op)`}),` — trả về `,c.jsx(t.code,{children:`{ sent: false }`}),` mà không ném lỗi khi chưa cấu hình (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ truyền provider trực tiếp (một lần chuẩn hóa)`}),` — chấp nhận trực tiếp instance `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage>`}),` (gọi thẳng `,c.jsx(t.code,{children:`provider.send()`}),` không lặp chuẩn hóa) hoặc callback `,c.jsx(t.code,{children:`CmsEmailSendListener`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra & bảo vệ header đầy đủ`}),` — xác thực địa chỉ email, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`/`,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),` và chặn ký tự điều khiển `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` qua `,c.jsx(t.code,{children:`CmsEmailAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái kênh độc lập`}),` — giữ tham chiếu `,c.jsx(t.code,{children:`provider`}),` tĩnh riêng biệt, hoàn toàn tách khỏi `,c.jsx(t.code,{children:`CmsSms`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(t.h4,{id:`cmsemailisconfigured`,children:c.jsx(t.code,{children:`CmsEmail.isConfigured`})}),`
`,c.jsx(t.p,{children:`Kiểm tra đã đăng ký email provider hoặc callback gửi hay chưa.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu đã cấu hình, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

if (CmsEmail.isConfigured()) {
  console.log('Email transport đã sẵn sàng')
}
`})}),`
`,c.jsx(t.h4,{id:`cmsemailreset`,children:c.jsx(t.code,{children:`CmsEmail.reset`})}),`
`,c.jsx(t.p,{children:`Đặt lại provider/listener gửi email và địa chỉ gửi mặc định về trạng thái không hoạt động.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

CmsEmail.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmsemailinit`,children:c.jsx(t.code,{children:`CmsEmail.init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký trực tiếp instance email provider (chỉ chuẩn hóa một lần khi không truyền `,c.jsx(t.code,{children:`defaultFrom`}),`) hoặc callback gửi tùy chỉnh kèm địa chỉ người gửi mặc định. Truyền `,c.jsx(t.code,{children:`undefined`}),` sẽ đưa kênh về trạng thái không hoạt động.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsEmailMessage, CmsEmailNormalizedMessage> | CmsEmailSendListener`}),` — instance provider hoặc hàm callback gửi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — địa chỉ email người gửi mặc định tùy chọn (bọc provider nếu truyền kèm để ghi đè `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`typeof CmsEmail`}),` — tham chiếu lớp `,c.jsx(t.code,{children:`CmsEmail`}),` để gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h3,{id:`gửi-email`,children:`Gửi email`}),`
`,c.jsx(t.h4,{id:`cmsemailsend`,children:c.jsx(t.code,{children:`CmsEmail.send`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra, chuẩn hóa và gửi email thông qua provider hoặc listener đã cấu hình. Trả về `,c.jsx(t.code,{children:`{ sent: false }`}),` an toàn khi chưa cấu hình.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsEmailMessage`}),` — dữ liệu email cần gửi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsEmail } from '@dxtmisha/cms-api'

const result = await CmsEmail.send({
  to: ['user@example.com'],
  subject: 'Đặt lại mật khẩu',
  text: 'Sử dụng liên kết này để đặt lại mật khẩu.',
  html: '<p>Sử dụng liên kết này để đặt lại mật khẩu.</p>',
  group: 'auth:reset'
})
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsemailmessage`,children:c.jsx(t.code,{children:`CmsEmailMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — địa chỉ hoặc danh sách người nhận.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — địa chỉ người gửi tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subject: string`}),` — tiêu đề bắt buộc không rỗng, không chứa `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — nội dung văn bản thuần (cần ít nhất `,c.jsx(t.code,{children:`text`}),` hoặc `,c.jsx(t.code,{children:`html`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`html?: string`}),` — nội dung HTML tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cc?: string | readonly string[]`}),` — danh sách CC tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bcc?: string | readonly string[]`}),` — danh sách BCC tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replyTo?: string`}),` — địa chỉ trả lời tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attachments?: CmsNotificationAttachment[]`}),` — tệp đính kèm tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm thông báo logic tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — metadata tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailnormalizedmessage`,children:c.jsx(t.code,{children:`CmsEmailNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Cùng các trường như `,c.jsx(t.code,{children:`CmsEmailMessage`}),`, với `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc?`}),`, `,c.jsx(t.code,{children:`bcc?`}),` đã chuẩn hóa và loại trùng thành `,c.jsx(t.code,{children:`string[]`}),`, `,c.jsx(t.code,{children:`group`}),` dạng `,c.jsx(t.code,{children:`string | undefined`}),` và `,c.jsx(t.code,{children:`metadata`}),` đã làm sạch.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsemailsendlistener`,children:c.jsx(t.code,{children:`CmsEmailSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — chữ ký callback gửi email đã chuẩn hóa.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};