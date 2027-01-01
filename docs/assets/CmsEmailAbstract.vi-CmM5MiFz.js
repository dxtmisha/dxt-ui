import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsEmailAbstract - Trình cung cấp email cơ sở (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsemailabstract`,children:`Lớp CmsEmailAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` và là `,c.jsx(n.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` cho các adapter gửi email (SMTP, Resend, SendGrid, AWS SES, v.v.). Lớp thiết lập `,c.jsx(n.code,{children:`CMS_EMAIL_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-email'`}),`), kiểm tra và chuyển email về chữ thường qua `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`, bắt buộc `,c.jsx(n.code,{children:`subject`}),` và nội dung (`,c.jsx(n.code,{children:`text`}),` hoặc `,c.jsx(n.code,{children:`html`}),`), chặn tấn công chèn header (`,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`) và xác thực tệp đính kèm.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra & loại trùng địa chỉ email`}),` — chuẩn hóa `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),` và `,c.jsx(n.code,{children:`defaultFrom`}),` qua `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn chặn chèn header`}),` — từ chối các ký tự `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),`, `,c.jsx(n.code,{children:`\\0`}),` trong `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`attachment.filename`}),`, `,c.jsx(n.code,{children:`attachment.contentType`}),` và thông tin người gửi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra nội dung bắt buộc`}),` — yêu cầu `,c.jsx(n.code,{children:`subject`}),` không rỗng và có ít nhất một trong hai trường `,c.jsx(n.code,{children:`text`}),` hoặc `,c.jsx(n.code,{children:`html`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn kiểu cho tệp đính kèm`}),` — đảm bảo mỗi tệp đính kèm có `,c.jsx(n.code,{children:`filename`}),` an toàn không rỗng và `,c.jsx(n.code,{children:`content`}),` hợp lệ (`,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),` hoặc `,c.jsx(n.code,{children:`ArrayBuffer`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký trực tiếp`}),` — các lớp con kế thừa `,c.jsx(n.code,{children:`send()`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, truyền thẳng vào `,c.jsx(n.code,{children:`CmsEmail.init(provider)`}),` hoặc `,c.jsx(n.code,{children:`initCmsApi({ email: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp con truyền `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` vào `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsEmailAbstract`}),` kiểm tra `,c.jsx(n.code,{children:`options.defaultFrom`}),` ngay sau `,c.jsx(n.code,{children:`super(options)`}),` và ném `,c.jsx(n.code,{children:`cms-email:config`}),` nếu không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình email provider (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra--chuẩn-hóa-email-protected`,children:`Kiểm tra & chuẩn hóa email (protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeAttachments(attachments: unknown): CmsNotificationAttachment[] | undefined`}),` — xác thực mảng tệp đính kèm: `,c.jsx(n.code,{children:`filename`}),` an toàn không rỗng, `,c.jsx(n.code,{children:`content`}),` hợp lệ (`,c.jsx(n.code,{children:`string | ArrayBufferView | ArrayBuffer`}),`) và `,c.jsx(n.code,{children:`contentType`}),` không chứa ký tự điều khiển.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsEmailMessage): CmsEmailNormalizedMessage`}),` — kiểm tra và chuẩn hóa `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`replyTo`}),`, `,c.jsx(n.code,{children:`subject`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`attachments`}),`, `,c.jsx(n.code,{children:`group`}),` và `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — chuẩn hóa người gửi/`,c.jsx(n.code,{children:`replyTo`}),` tùy chọn; trả về `,c.jsx(n.code,{children:`undefined`}),` khi rỗng hoặc khi không hợp lệ với `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — kiểm tra một địa chỉ email qua `,c.jsx(n.code,{children:`CmsVerification.normalizeEmail(recipient, false)`}),` hoặc ném `,c.jsx(n.code,{children:`cms-email:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Các trường `,c.jsx(n.code,{children:`cc`}),`/`,c.jsx(n.code,{children:`bcc`}),` tùy chọn chấp nhận `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`[]`}),` và sẽ được lược bỏ khỏi payload đã chuẩn hóa khi rỗng. `,c.jsx(n.code,{children:`subject`}),` phải không rỗng và không chứa `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`, đồng thời ít nhất một trong `,c.jsx(n.code,{children:`text`}),`/`,c.jsx(n.code,{children:`html`}),` phải có nội dung.`]}),`
`,c.jsxs(n.h2,{id:`nguyên-nhân-lỗi-cms-email`,children:[`Nguyên nhân lỗi (`,c.jsx(n.code,{children:`cms-email`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — `,c.jsx(n.code,{children:`defaultFrom`}),` rỗng hoặc sai định dạng email.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — địa chỉ email sai hoặc thiếu trong `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`cc`}),`, `,c.jsx(n.code,{children:`bcc`}),`, `,c.jsx(n.code,{children:`from`}),` hoặc `,c.jsx(n.code,{children:`replyTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — thiếu `,c.jsx(n.code,{children:`subject`}),`, thiếu nội dung (`,c.jsx(n.code,{children:`text`}),` và `,c.jsx(n.code,{children:`html`}),`), có ký tự điều khiển hoặc `,c.jsx(n.code,{children:`attachments`}),` không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — lỗi phát sinh từ `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};