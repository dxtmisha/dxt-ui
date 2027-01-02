import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSms - Gửi SMS (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmssms`,children:`Lớp CmsSms`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsSms`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để gửi tin nhắn SMS qua các trình cung cấp bên ngoài (Twilio, Vonage, AWS SNS, v.v.). Lớp tuân theo cùng mẫu thiết kế với `,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsStorage`}),` và `,c.jsx(t.code,{children:`CmsPassword`}),`: khi chưa cấu hình provider hoặc listener qua `,c.jsx(t.code,{children:`CmsSms.init()`}),`, `,c.jsx(t.code,{children:`send()`}),` không gây tác dụng phụ và trả về `,c.jsx(t.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định an toàn (no-op)`}),` — trả về `,c.jsx(t.code,{children:`{ sent: false }`}),` mà không ném lỗi khi chưa cấu hình (`,c.jsx(t.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ truyền provider trực tiếp (một lần chuẩn hóa)`}),` — chấp nhận trực tiếp instance `,c.jsx(t.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` (gọi thẳng `,c.jsx(t.code,{children:`provider.send()`}),` không lặp chuẩn hóa) hoặc callback `,c.jsx(t.code,{children:`CmsSmsSendListener`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra E.164 & bảo vệ Sender ID`}),` — chuẩn hóa số điện thoại người nhận sang chữ số E.164 và chặn `,c.jsx(t.code,{children:`CR`}),`/`,c.jsx(t.code,{children:`LF`}),`/`,c.jsx(t.code,{children:`NUL`}),` trong `,c.jsx(t.code,{children:`from`}),`/`,c.jsx(t.code,{children:`defaultFrom`}),` qua `,c.jsx(t.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái kênh độc lập`}),` — giữ tham chiếu `,c.jsx(t.code,{children:`provider`}),` tĩnh riêng biệt, hoàn toàn tách khỏi `,c.jsx(t.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(t.h4,{id:`cmssmsisconfigured`,children:c.jsx(t.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(t.p,{children:`Kiểm tra đã đăng ký SMS provider hoặc callback gửi hay chưa.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu đã cấu hình, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS transport đã sẵn sàng')
}
`})}),`
`,c.jsx(t.h4,{id:`cmssmsreset`,children:c.jsx(t.code,{children:`CmsSms.reset`})}),`
`,c.jsx(t.p,{children:`Đặt lại provider/listener gửi SMS và người gửi mặc định về trạng thái không hoạt động.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(t.h4,{id:`cmssmsinit`,children:c.jsx(t.code,{children:`CmsSms.init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký trực tiếp instance SMS provider (chỉ chuẩn hóa một lần khi không truyền `,c.jsx(t.code,{children:`defaultFrom`}),`) hoặc callback gửi tùy chỉnh kèm Sender ID hoặc số điện thoại mặc định. Truyền `,c.jsx(t.code,{children:`undefined`}),` sẽ đưa kênh về trạng thái không hoạt động.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — instance provider hoặc hàm callback gửi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultFrom?: string`}),` — Sender ID hoặc số điện thoại người gửi mặc định tùy chọn (bọc provider nếu truyền kèm để ghi đè `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`typeof CmsSms`}),` — tham chiếu lớp `,c.jsx(t.code,{children:`CmsSms`}),` để gọi nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

// 1. Đăng ký callback listener kèm Sender ID chữ-số
CmsSms.init(
  async (message) => {
    const id = await smsClient.send(message)
    return { sent: true, id, provider: 'twilio' }
  },
  'DXT-CMS'
)

// 2. Đăng ký trực tiếp provider CmsSmsAbstract (chuẩn hóa một lần)
CmsSms.init(smsProvider)

// 3. Hoặc cấu hình qua initCmsApi()
await initCmsApi({ sms: smsProvider })
`})}),`
`,c.jsx(t.h3,{id:`gửi-sms`,children:`Gửi SMS`}),`
`,c.jsx(t.h4,{id:`cmssmssend`,children:c.jsx(t.code,{children:`CmsSms.send`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra, chuẩn hóa và gửi SMS thông qua provider hoặc listener đã cấu hình. Trả về `,c.jsx(t.code,{children:`{ sent: false }`}),` an toàn khi chưa cấu hình.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: CmsSmsMessage`}),` — dữ liệu tin nhắn SMS cần gửi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(t.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Mã xác thực của bạn là 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmssmsmessage`,children:c.jsx(t.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to: string | readonly string[]`}),` — số điện thoại hoặc danh sách số điện thoại người nhận.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`from?: string`}),` — số điện thoại hoặc Sender ID chữ-số tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — nội dung tin nhắn SMS bắt buộc không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm thông báo logic tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — metadata tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(t.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Cùng các trường như `,c.jsx(t.code,{children:`CmsSmsMessage`}),`, với `,c.jsx(t.code,{children:`to`}),` đã chuẩn hóa và loại trùng thành `,c.jsx(t.code,{children:`string[]`}),` chữ số E.164, `,c.jsx(t.code,{children:`group`}),` dạng `,c.jsx(t.code,{children:`string | undefined`}),` và `,c.jsx(t.code,{children:`metadata`}),` đã làm sạch.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmssmssendlistener`,children:c.jsx(t.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — chữ ký callback gửi SMS đã chuẩn hóa.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};