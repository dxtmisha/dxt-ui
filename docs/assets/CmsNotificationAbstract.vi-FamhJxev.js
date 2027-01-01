import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsNotificationAbstract - Trình cung cấp thông báo cơ sở (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsnotificationabstract`,children:`Lớp CmsNotificationAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(t.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` triển khai `,c.jsx(t.code,{children:`CmsNotificationProvider`}),` cho các adapter gửi email và SMS (`,c.jsx(t.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`). Lớp cung cấp API thống nhất `,c.jsx(t.code,{children:`send()`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, chuẩn hóa và loại trùng người nhận với độ phức tạp `,c.jsx(t.code,{children:`O(n)`}),`, bảo vệ khỏi ký tự điều khiển (`,c.jsx(t.code,{children:`CR`}),`, `,c.jsx(t.code,{children:`LF`}),`, `,c.jsx(t.code,{children:`NUL`}),`), gán `,c.jsx(t.code,{children:`defaultFrom`}),`, làm sạch `,c.jsx(t.code,{children:`metadata`}),`, chuẩn hóa kết quả gửi và định tuyến lỗi tập trung qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hợp đồng `,c.jsx(t.code,{children:`CmsNotificationProvider`}),` thống nhất`]}),` — triển khai `,c.jsx(t.code,{children:`send()`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, ràng buộc ngữ cảnh `,c.jsx(t.code,{children:`send`}),` trong constructor để truyền trực tiếp instance vào `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi()`}),` với duy nhất một lần kiểm tra và chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bảo vệ khỏi ký tự điều khiển (`,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),`)`]}),` — từ chối `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),`, `,c.jsx(t.code,{children:`\\0`}),` thông qua `,c.jsx(t.code,{children:`hasControlCharacters()`}),` trong `,c.jsx(t.code,{children:`normalizeOptionalSender()`}),` và các lớp con.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Loại trùng người nhận `,c.jsx(t.code,{children:`O(n)`})]}),` — chuẩn hóa người nhận đơn lẻ hoặc mảng qua `,c.jsx(t.code,{children:`toArray()`}),` và loại trùng bằng `,c.jsx(t.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả chuẩn hóa & metadata an toàn`}),` — chuyển đổi `,c.jsx(t.code,{children:`void`}),`, `,c.jsx(t.code,{children:`boolean`}),` và đối tượng `,c.jsx(t.code,{children:`CmsNotificationResult`}),` thành cấu trúc `,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`, bỏ qua `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` chỉ chứa khoảng trắng và làm sạch `,c.jsx(t.code,{children:`metadata`}),` khỏi prototype pollution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tách lỗi rõ ràng`}),` — giữ nguyên mã lỗi kiểm tra dữ liệu (`,c.jsx(t.code,{children:`invalidRecipient`}),`, `,c.jsx(t.code,{children:`invalidMessage`}),`, `,c.jsx(t.code,{children:`config`}),`), đồng thời định tuyến ngoại lệ ngoài ý muốn từ transport qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` với mã `,c.jsx(t.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Lớp con gọi `,c.jsx(t.code,{children:`super(options)`}),` rồi gọi `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` sau khi `,c.jsx(t.code,{children:`this.errorGroup`}),` đã được khởi tạo.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình cơ sở (`,c.jsx(t.code,{children:`prefix`}),`, `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsNotificationAbstract,
  type CmsNotificationMessageBase,
  type CmsNotificationProviderOptions,
  type CmsNotificationResult
} from '@dxtmisha/cms-api'

export class CustomNotificationProvider extends CmsNotificationAbstract<CmsNotificationMessageBase> {
  protected readonly errorGroup = 'cms-custom-notification'

  constructor(options: CmsNotificationProviderOptions = {}) {
    super(options)
    this.initDefaultFrom(options.defaultFrom)
  }

  protected override normalizeRecipient(recipient: unknown): string {
    return String(recipient ?? '').trim()
  }

  protected override normalizeMessage(message: CmsNotificationMessageBase): CmsNotificationMessageBase {
    return {
      ...message,
      to: this.normalizeRecipients(message.to, true)
    }
  }

  protected override async sendRaw(message: CmsNotificationMessageBase): Promise<CmsNotificationResult> {
    return { sent: true, provider: 'custom', metadata: { recipients: message.to } }
  }
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra `,c.jsx(t.code,{children:`message`}),` là đối tượng thuần, chuẩn hóa qua `,c.jsx(t.code,{children:`normalizeMessage()`}),`, gọi `,c.jsx(t.code,{children:`sendRaw()`}),` và trả về `,c.jsx(t.code,{children:`CmsNotificationResult`}),` đã chuẩn hóa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: TMessage`}),` — dữ liệu thông báo cần gửi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Xin chào!'
})
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Trả về các tùy chọn khởi tạo đã ràng buộc, tương thích với `,c.jsx(t.code,{children:`CmsEmail.init()`}),`, `,c.jsx(t.code,{children:`CmsSms.init()`}),` và `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — hàm `,c.jsx(t.code,{children:`send`}),` đã ràng buộc và `,c.jsx(t.code,{children:`defaultFrom`}),` tùy chọn.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-hỗ-trợ-protected`,children:`Phương thức hỗ trợ (protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasControlCharacters(value: string): boolean`}),` — kiểm tra chuỗi có chứa `,c.jsx(t.code,{children:`\\r`}),`, `,c.jsx(t.code,{children:`\\n`}),` hoặc `,c.jsx(t.code,{children:`\\0`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefaultFrom(value: unknown): void`}),` — kiểm tra và lưu `,c.jsx(t.code,{children:`this.defaultFrom`}),` sau khi lớp con khởi tạo `,c.jsx(t.code,{children:`errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — cắt khoảng trắng người gửi tùy chọn và chặn ký tự điều khiển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — chuẩn hóa và loại trùng người nhận theo `,c.jsx(t.code,{children:`O(n)`}),`; coi `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` là mảng rỗng khi `,c.jsx(t.code,{children:`required = false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — chuyển `,c.jsx(t.code,{children:`void`}),` (`,c.jsx(t.code,{children:`{ sent: true }`}),`), `,c.jsx(t.code,{children:`boolean`}),` hoặc object thành `,c.jsx(t.code,{children:`CmsNotificationResult`}),`, bỏ qua `,c.jsx(t.code,{children:`id`}),`/`,c.jsx(t.code,{children:`provider`}),` rỗng và làm sạch `,c.jsx(t.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — kiểm tra `,c.jsx(t.code,{children:`defaultFrom`}),` không phát sinh lỗi `,c.jsx(t.code,{children:`invalidRecipient`}),` phụ và ném mã `,c.jsx(t.code,{children:`'config'`}),` nếu không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — ưu tiên `,c.jsx(t.code,{children:`message.from`}),` rõ ràng hơn `,c.jsx(t.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — làm sạch metadata tùy chọn qua `,c.jsx(t.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-trừu-tượng-cần-triển-khai`,children:`Phương thức trừu tượng cần triển khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — kiểm tra và chuẩn hóa một người nhận hoặc ném `,c.jsx(t.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — kiểm tra và chuẩn hóa thông điệp gửi đi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — thực hiện gửi thực tế qua transport hoặc SDK bên ngoài.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(t.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — `,c.jsxs(t.em,{children:[`(kế thừa từ `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`)`]}),` tiền tố tùy chọn của provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — địa chỉ hoặc định danh người gửi mặc định.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsnotificationresult`,children:c.jsx(t.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sent: boolean`}),` — thông điệp đã được chấp nhận gửi hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — định danh thông điệp từ provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — tên provider.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — metadata đã được làm sạch từ provider.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thứ-tự-khởi-tạo-constructor`,children:`Thứ tự khởi tạo constructor`}),`
`,c.jsxs(t.p,{children:[`Trong TypeScript/ES2022, các thuộc tính của lớp con chỉ được khởi tạo sau khi `,c.jsx(t.code,{children:`super()`}),` kết thúc, nên `,c.jsx(t.code,{children:`CmsNotificationAbstract`}),` chủ ý `,c.jsx(t.strong,{children:`không`}),` đọc `,c.jsx(t.code,{children:`this.errorGroup`}),` trong constructor của nó. Các lớp con phải gọi `,c.jsx(t.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` ngay sau `,c.jsx(t.code,{children:`super(options)`}),` để lỗi cấu hình thuộc đúng `,c.jsx(t.code,{children:`errorGroup`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};