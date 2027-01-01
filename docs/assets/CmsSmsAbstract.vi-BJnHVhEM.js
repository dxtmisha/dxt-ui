import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSmsAbstract - Trình cung cấp SMS cơ sở (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmssmsabstract`,children:`Lớp CmsSmsAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` và là `,c.jsx(t.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` cho các adapter gửi SMS (Twilio, Vonage, AWS SNS, v.v.). Lớp thiết lập `,c.jsx(t.code,{children:`CMS_SMS_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-sms'`}),`), kiểm tra và chuẩn hóa số điện thoại người nhận sang chuỗi chữ số E.164 qua `,c.jsx(t.code,{children:`CmsVerification.normalizePhone()`}),`, bắt buộc trường `,c.jsx(t.code,{children:`text`}),` không rỗng và hỗ trợ Sender ID dạng chữ-số kèm bảo vệ khỏi ký tự điều khiển.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa số điện thoại E.164`}),` — loại bỏ ký tự định dạng và xác thực số điện thoại bằng `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` (chỉ gồm chữ số, không có dấu `,c.jsx(t.code,{children:`+`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Sender ID dạng chữ-số`}),` — chấp nhận cả số điện thoại và định danh người gửi (như `,c.jsx(t.code,{children:`'DXT-CMS'`}),`) cho `,c.jsx(t.code,{children:`from`}),`/`,c.jsx(t.code,{children:`defaultFrom`}),`, đồng thời chặn `,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),`, `,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra nội dung bắt buộc`}),` — cắt khoảng trắng `,c.jsx(t.code,{children:`text`}),` và ném `,c.jsx(t.code,{children:`cms-sms:invalidMessage`}),` nếu rỗng hoặc thiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký trực tiếp`}),` — các lớp con kế thừa `,c.jsx(t.code,{children:`send()`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, truyền thẳng vào `,c.jsx(t.code,{children:`CmsSms.init(provider)`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ sms: provider })`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp con truyền `,c.jsx(t.code,{children:`CmsNotificationProviderOptions`}),` vào `,c.jsx(t.code,{children:`super(options)`}),`. `,c.jsx(t.code,{children:`CmsSmsAbstract`}),` xác thực `,c.jsx(t.code,{children:`options.defaultFrom`}),` ngay sau `,c.jsx(t.code,{children:`super(options)`}),` và ném `,c.jsx(t.code,{children:`cms-sms:config`}),` nếu rỗng hoặc chứa ký tự điều khiển.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình SMS provider (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra--chuẩn-hóa-sms-protected`,children:`Kiểm tra & chuẩn hóa SMS (protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: CmsSmsMessage): CmsSmsNormalizedMessage`}),` — kiểm tra và chuẩn hóa `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`from`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`group`}),` và `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — xác thực một số điện thoại qua `,c.jsx(t.code,{children:`CmsVerification.normalizePhone(recipient, false)`}),` hoặc ném `,c.jsx(t.code,{children:`cms-sms:invalidRecipient`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Các số điện thoại trùng nhau sau khi chuẩn hóa về chữ số (ví dụ `,c.jsx(t.code,{children:`'+84 90 123 4567'`}),` và `,c.jsx(t.code,{children:`'84901234567'`}),`) sẽ tự động được loại trùng theo độ phức tạp `,c.jsx(t.code,{children:`O(n)`}),`.`]}),`
`,c.jsxs(t.h2,{id:`nguyên-nhân-lỗi-cms-sms`,children:[`Nguyên nhân lỗi (`,c.jsx(t.code,{children:`cms-sms`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`config`}),` — `,c.jsx(t.code,{children:`defaultFrom`}),` rỗng hoặc chứa ký tự điều khiển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidRecipient`}),` — số điện thoại người nhận không hợp lệ/trống hoặc `,c.jsx(t.code,{children:`from`}),` chứa `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalidMessage`}),` — thiếu nội dung `,c.jsx(t.code,{children:`text`}),` hoặc chỉ gồm khoảng trắng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`send`}),` — lỗi phát sinh từ `,c.jsx(t.code,{children:`sendRaw()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};