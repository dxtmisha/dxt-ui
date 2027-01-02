import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsEmailAbstract - Trình cung cấp email cơ sở (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsemailabstract`,children:`Lớp CmsEmailAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` và là `,c.jsx(t.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` cho các adapter gửi email (SMTP, Resend, SendGrid, AWS SES, v.v.). Lớp thiết lập `,c.jsx(t.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-email'`}),`), kiểm tra và chuyển email về chữ thường qua `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`, bắt buộc `,c.jsx(t.code,{children:`subject`}),` và nội dung (`,c.jsx(t.code,{children:`text`}),` hoặc `,c.jsx(t.code,{children:`html`}),`), chặn tấn công chèn header (`,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`) và xác thực tệp đính kèm.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra & loại trùng địa chỉ email`}),` — chuẩn hóa `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),` và `,c.jsx(t.code,{children:`defaultFrom`}),` qua `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ngăn chặn chèn header`}),` — từ chối các ký tự `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),`, `,c.jsx(t.code,{children:`\\0`}),` trong `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`attachment.filename`}),`, `,c.jsx(t.code,{children:`attachment.contentType`}),` và thông tin người gửi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra nội dung bắt buộc`}),` — yêu cầu `,c.jsx(t.code,{children:`subject`}),` không rỗng và có ít nhất một trong hai trường `,c.jsx(t.code,{children:`text`}),` hoặc `,c.jsx(t.code,{children:`html`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn kiểu cho tệp đính kèm`}),` — đảm bảo mỗi tệp đính kèm có `,c.jsx(t.code,{children:`filename`}),` an toàn không rỗng và `,c.jsx(t.code,{children:`content`}),` hợp lệ (`,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),` hoặc `,c.jsx(t.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký trực tiếp`}),` — các lớp con kế thừa `,c.jsx(t.code,{children:`send()`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, truyền thẳng vào `,c.jsx(t.code,{children:`CmsEmail.init(provider)`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp con truyền `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` vào `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsEmailAbstract`}),` kiểm tra `,c.jsx(t.code,{children:`options.defaultFrom`}),` ngay sau `,c.jsx(t.code,{children:`super(options)`}),` và ném `,c.jsx(t.code,{children:`cms-email:config`}),` nếu không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình email provider (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsEmailAbstract,
  type CmsEmailNormalizedMessage,
  type CmsNotificationResult
} from '@dxtmisha/cms-api'

export class ResendEmailProvider extends CmsEmailAbstract {
  constructor(
    private readonly sendViaApi: (message: CmsEmailNormalizedMessage) => Promise<string>,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  protected override async sendRaw(
    message: CmsEmailNormalizedMessage
  ): Promise<CmsNotificationResult> {
    const id = await this.sendViaApi(message)
    return { sent: true, id, provider: 'resend' }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra--chuẩn-hóa-email-protected`,children:`Kiểm tra & chuẩn hóa email (protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — xác thực mảng tệp đính kèm: `,c.jsx(t.code,{children:`filename`}),` an toàn không rỗng, `,c.jsx(t.code,{children:`content`}),` hợp lệ (`,c.jsx(t.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`) và `,c.jsx(t.code,{children:`contentType`}),` không chứa ký tự điều khiển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — kiểm tra và chuẩn hóa `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`replyTo`}),`, `,c.jsx(t.code,{children:`subject`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`attachments`}),`, `,c.jsx(t.code,{children:`group`}),` và `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — chuẩn hóa người gửi/`,c.jsx(t.code,{children:`replyTo`}),` tùy chọn; trả về `,c.jsx(t.code,{children:`undefined`}),` khi rỗng hoặc khi không hợp lệ với `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — kiểm tra một địa chỉ email qua `,c.jsx(t.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` hoặc ném `,c.jsx(t.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Các trường `,c.jsx(t.code,{children:`cc`}),`/`,c.jsx(t.code,{children:`bcc`}),` tùy chọn chấp nhận `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`[]`}),` và sẽ được lược bỏ khỏi payload đã chuẩn hóa khi rỗng. `,c.jsx(t.code,{children:`subject`}),` phải không rỗng và không chứa `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`, đồng thời ít nhất một trong `,c.jsx(t.code,{children:`text`}),`/`,c.jsx(t.code,{children:`html`}),` phải có nội dung.`]}),`
`,c.jsxs(t.h2,{id:`nguyên-nhân-lỗi-cms-email`,children:[`Nguyên nhân lỗi (`,c.jsx(t.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — `,c.jsx(t.code,{children:`defaultFrom`}),` rỗng hoặc sai định dạng email.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — địa chỉ email sai hoặc thiếu trong `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`cc`}),`, `,c.jsx(t.code,{children:`bcc`}),`, `,c.jsx(t.code,{children:`from`}),` hoặc `,c.jsx(t.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — thiếu `,c.jsx(t.code,{children:`subject`}),`, thiếu nội dung (`,c.jsx(t.code,{children:`text`}),` và `,c.jsx(t.code,{children:`html`}),`), có ký tự điều khiển hoặc `,c.jsx(t.code,{children:`attachments`}),` không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — lỗi phát sinh từ `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};