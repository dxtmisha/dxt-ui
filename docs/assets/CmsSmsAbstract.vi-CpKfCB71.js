import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSmsAbstract - Trình cung cấp SMS cơ sở (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmssmsabstract`,children:`Lớp CmsSmsAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` và là `,c.jsx(n.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` cho các adapter gửi SMS (Twilio, Vonage, AWS SNS, v.v.). Lớp thiết lập `,c.jsx(n.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-sms'`}),`), kiểm tra và chuẩn hóa số điện thoại người nhận sang chuỗi chữ số E.164 qua `,c.jsx(n.code,{children:`CmsVerification.normalizePhone()`}),`, bắt buộc trường `,c.jsx(n.code,{children:`text`}),` không rỗng và hỗ trợ Sender ID dạng chữ-số kèm bảo vệ khỏi ký tự điều khiển.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa số điện thoại E.164`}),` — loại bỏ ký tự định dạng và xác thực số điện thoại bằng `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (chỉ gồm chữ số, không có dấu `,c.jsx(n.code,{children:`+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Sender ID dạng chữ-số`}),` — chấp nhận cả số điện thoại và định danh người gửi (như `,c.jsx(n.code,{children:`'DXT-CMS'`}),`) cho `,c.jsx(n.code,{children:`from`}),`/`,c.jsx(n.code,{children:`defaultFrom`}),`, đồng thời chặn `,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),`, `,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra nội dung bắt buộc`}),` — cắt khoảng trắng `,c.jsx(n.code,{children:`text`}),` và ném `,c.jsx(n.code,{children:`cms-sms:invalidMessage`}),` nếu rỗng hoặc thiếu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký trực tiếp`}),` — các lớp con kế thừa `,c.jsx(n.code,{children:`send()`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, truyền thẳng vào `,c.jsx(n.code,{children:`CmsSms.init(provider)`}),` hoặc `,c.jsx(n.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp con truyền `,c.jsx(n.code,{children:`CmsNotificationProviderOptions`}),` vào `,c.jsx(n.code,{children:`super(options)`}),`. `,c.jsx(n.code,{children:`CmsSmsAbstract`}),` xác thực `,c.jsx(n.code,{children:`options.defaultFrom`}),` ngay sau `,c.jsx(n.code,{children:`super(options)`}),` và ném `,c.jsx(n.code,{children:`cms-sms:config`}),` nếu rỗng hoặc chứa ký tự điều khiển.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình SMS provider (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  CmsSmsAbstract,
  type CmsNotificationResult,
  type CmsSmsNormalizedMessage
} from '@dxtmisha/cms-api'

export class TwilioSmsProvider extends CmsSmsAbstract {
  constructor(
    private readonly sendViaApi: (message: CmsSmsNormalizedMessage) => Promise<string>,
    defaultFrom?: string
  ) {
    super({ defaultFrom })
  }

  protected override async sendRaw(
    message: CmsSmsNormalizedMessage
  ): Promise<CmsNotificationResult> {
    const id = await this.sendViaApi(message)
    return { sent: true, id, provider: 'twilio' }
  }
}
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra--chuẩn-hóa-sms-protected`,children:`Kiểm tra & chuẩn hóa SMS (protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — kiểm tra và chuẩn hóa `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`from`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`group`}),` và `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — xác thực một số điện thoại qua `,c.jsx(n.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` hoặc ném `,c.jsx(n.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Các số điện thoại trùng nhau sau khi chuẩn hóa về chữ số (ví dụ `,c.jsx(n.code,{children:`'+84 90 123 4567'`}),` và `,c.jsx(n.code,{children:`'84901234567'`}),`) sẽ tự động được loại trùng theo độ phức tạp `,c.jsx(n.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(n.h2,{id:`nguyên-nhân-lỗi-cms-sms`,children:[`Nguyên nhân lỗi (`,c.jsx(n.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`config`}),` — `,c.jsx(n.code,{children:`defaultFrom`}),` rỗng hoặc chứa ký tự điều khiển.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidRecipient`}),` — số điện thoại người nhận không hợp lệ/trống hoặc `,c.jsx(n.code,{children:`from`}),` chứa `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalidMessage`}),` — thiếu nội dung `,c.jsx(n.code,{children:`text`}),` hoặc chỉ gồm khoảng trắng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`send`}),` — lỗi phát sinh từ `,c.jsx(n.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};