import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsNotificationAbstract - Trình cung cấp thông báo cơ sở (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsnotificationabstract`,children:`Lớp CmsNotificationAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(n.strong,{children:`Lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` triển khai `,c.jsx(n.code,{children:`CmsNotificationProvider`}),` cho các adapter gửi email và SMS (`,c.jsx(n.code,{children:`CmsEmailAbstract`}),`, `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`). Lớp cung cấp API thống nhất `,c.jsx(n.code,{children:`send()`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, chuẩn hóa và loại trùng người nhận với độ phức tạp `,c.jsx(n.code,{children:`O(n)`}),`, bảo vệ khỏi ký tự điều khiển (`,c.jsx(n.code,{children:`CR`}),`, `,c.jsx(n.code,{children:`LF`}),`, `,c.jsx(n.code,{children:`NUL`}),`), gán `,c.jsx(n.code,{children:`defaultFrom`}),`, làm sạch `,c.jsx(n.code,{children:`metadata`}),`, chuẩn hóa kết quả gửi và định tuyến lỗi tập trung qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hợp đồng `,c.jsx(n.code,{children:`CmsNotificationProvider`}),` thống nhất`]}),` — triển khai `,c.jsx(n.code,{children:`send()`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, ràng buộc ngữ cảnh `,c.jsx(n.code,{children:`send`}),` trong constructor để truyền trực tiếp instance vào `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),` hoặc `,c.jsx(n.code,{children:`initCmsApi()`}),` với duy nhất một lần kiểm tra và chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo vệ khỏi ký tự điều khiển (`,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),`)`]}),` — từ chối `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),`, `,c.jsx(n.code,{children:`\\0`}),` thông qua `,c.jsx(n.code,{children:`hasControlCharacters()`}),` trong `,c.jsx(n.code,{children:`normalizeOptionalSender()`}),` và các lớp con.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Loại trùng người nhận `,c.jsx(n.code,{children:`O(n)`})]}),` — chuẩn hóa người nhận đơn lẻ hoặc mảng qua `,c.jsx(n.code,{children:`toArray()`}),` và loại trùng bằng `,c.jsx(n.code,{children:`Set<string>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả chuẩn hóa & metadata an toàn`}),` — chuyển đổi `,c.jsx(n.code,{children:`void`}),`, `,c.jsx(n.code,{children:`boolean`}),` và đối tượng `,c.jsx(n.code,{children:`CmsNotificationResult`}),` thành cấu trúc `,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`, bỏ qua `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` chỉ chứa khoảng trắng và làm sạch `,c.jsx(n.code,{children:`metadata`}),` khỏi prototype pollution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tách lỗi rõ ràng`}),` — giữ nguyên mã lỗi kiểm tra dữ liệu (`,c.jsx(n.code,{children:`invalidRecipient`}),`, `,c.jsx(n.code,{children:`invalidMessage`}),`, `,c.jsx(n.code,{children:`config`}),`), đồng thời định tuyến ngoại lệ ngoài ý muốn từ transport qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` với mã `,c.jsx(n.code,{children:`'send'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Lớp con gọi `,c.jsx(n.code,{children:`super(options)`}),` rồi gọi `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` sau khi `,c.jsx(n.code,{children:`this.errorGroup`}),` đã được khởi tạo.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsNotificationProviderOptions = {}`}),` — tùy chọn cấu hình cơ sở (`,c.jsx(n.code,{children:`prefix`}),`, `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra `,c.jsx(n.code,{children:`message`}),` là đối tượng thuần, chuẩn hóa qua `,c.jsx(n.code,{children:`normalizeMessage()`}),`, gọi `,c.jsx(n.code,{children:`sendRaw()`}),` và trả về `,c.jsx(n.code,{children:`CmsNotificationResult`}),` đã chuẩn hóa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: TMessage`}),` — dữ liệu thông báo cần gửi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await provider.send({
  to: 'user@example.com',
  text: 'Xin chào!'
})
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Trả về các tùy chọn khởi tạo đã ràng buộc, tương thích với `,c.jsx(n.code,{children:`CmsEmail.init()`}),`, `,c.jsx(n.code,{children:`CmsSms.init()`}),` và `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`{ send: CmsNotificationSendListener<TNormalized>; defaultFrom?: string }`}),` — hàm `,c.jsx(n.code,{children:`send`}),` đã ràng buộc và `,c.jsx(n.code,{children:`defaultFrom`}),` tùy chọn.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options = provider.toInitOptions()
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-hỗ-trợ-protected`,children:`Phương thức hỗ trợ (protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasControlCharacters(value: string): boolean`}),` — kiểm tra chuỗi có chứa `,c.jsx(n.code,{children:`\\r`}),`, `,c.jsx(n.code,{children:`\\n`}),` hoặc `,c.jsx(n.code,{children:`\\0`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefaultFrom(value: unknown): void`}),` — kiểm tra và lưu `,c.jsx(n.code,{children:`this.defaultFrom`}),` sau khi lớp con khởi tạo `,c.jsx(n.code,{children:`errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeOptionalSender(value: unknown, isError?: boolean): string | undefined`}),` — cắt khoảng trắng người gửi tùy chọn và chặn ký tự điều khiển.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipients(recipients: CmsNotificationRecipient | null | undefined, required?: boolean): string[]`}),` — chuẩn hóa và loại trùng người nhận theo `,c.jsx(n.code,{children:`O(n)`}),`; coi `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` là mảng rỗng khi `,c.jsx(n.code,{children:`required = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeResult(result: CmsNotificationResult | boolean | void): CmsNotificationResult`}),` — chuyển `,c.jsx(n.code,{children:`void`}),` (`,c.jsx(n.code,{children:`{ sent: true }`}),`), `,c.jsx(n.code,{children:`boolean`}),` hoặc object thành `,c.jsx(n.code,{children:`CmsNotificationResult`}),`, bỏ qua `,c.jsx(n.code,{children:`id`}),`/`,c.jsx(n.code,{children:`provider`}),` rỗng và làm sạch `,c.jsx(n.code,{children:`metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveDefaultFrom(value: unknown): string`}),` — kiểm tra `,c.jsx(n.code,{children:`defaultFrom`}),` không phát sinh lỗi `,c.jsx(n.code,{children:`invalidRecipient`}),` phụ và ném mã `,c.jsx(n.code,{children:`'config'`}),` nếu không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveFrom(from: unknown): string | undefined`}),` — ưu tiên `,c.jsx(n.code,{children:`message.from`}),` rõ ràng hơn `,c.jsx(n.code,{children:`this.defaultFrom`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sanitizeMetadata(metadata: unknown): Record<string, unknown> | undefined`}),` — làm sạch metadata tùy chọn qua `,c.jsx(n.code,{children:`CmsVerification.normalizeMetadata()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-trừu-tượng-cần-triển-khai`,children:`Phương thức trừu tượng cần triển khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeRecipient(recipient: unknown): string`}),` — kiểm tra và chuẩn hóa một người nhận hoặc ném `,c.jsx(n.code,{children:`invalidRecipient`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`normalizeMessage(message: TMessage): TNormalized`}),` — kiểm tra và chuẩn hóa thông điệp gửi đi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendRaw(message: TNormalized): Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — thực hiện gửi thực tế qua transport hoặc SDK bên ngoài.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsnotificationprovideroptions`,children:c.jsx(n.code,{children:`CmsNotificationProviderOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — `,c.jsxs(n.em,{children:[`(kế thừa từ `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`)`]}),` tiền tố tùy chọn của provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — địa chỉ hoặc định danh người gửi mặc định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsnotificationresult`,children:c.jsx(n.code,{children:`CmsNotificationResult`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sent: boolean`}),` — thông điệp đã được chấp nhận gửi hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — định danh thông điệp từ provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — tên provider.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — metadata đã được làm sạch từ provider.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thứ-tự-khởi-tạo-constructor`,children:`Thứ tự khởi tạo constructor`}),`
`,c.jsxs(n.p,{children:[`Trong TypeScript/ES2022, các thuộc tính của lớp con chỉ được khởi tạo sau khi `,c.jsx(n.code,{children:`super()`}),` kết thúc, nên `,c.jsx(n.code,{children:`CmsNotificationAbstract`}),` chủ ý `,c.jsx(n.strong,{children:`không`}),` đọc `,c.jsx(n.code,{children:`this.errorGroup`}),` trong constructor của nó. Các lớp con phải gọi `,c.jsx(n.code,{children:`this.initDefaultFrom(options.defaultFrom)`}),` ngay sau `,c.jsx(n.code,{children:`super(options)`}),` để lỗi cấu hình thuộc đúng `,c.jsx(n.code,{children:`errorGroup`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};