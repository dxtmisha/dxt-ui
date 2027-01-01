import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSms - Gửi SMS (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmssms`,children:`Lớp CmsSms`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsSms`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để gửi tin nhắn SMS qua các trình cung cấp bên ngoài (Twilio, Vonage, AWS SNS, v.v.). Lớp tuân theo cùng mẫu thiết kế với `,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsStorage`}),` và `,c.jsx(n.code,{children:`CmsPassword`}),`: khi chưa cấu hình provider hoặc listener qua `,c.jsx(n.code,{children:`CmsSms.init()`}),`, `,c.jsx(n.code,{children:`send()`}),` không gây tác dụng phụ và trả về `,c.jsx(n.code,{children:`{ sent: false }`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định an toàn (no-op)`}),` — trả về `,c.jsx(n.code,{children:`{ sent: false }`}),` mà không ném lỗi khi chưa cấu hình (`,c.jsx(n.code,{children:`isConfigured() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ truyền provider trực tiếp (một lần chuẩn hóa)`}),` — chấp nhận trực tiếp instance `,c.jsx(n.code,{children:`CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage>`}),` (gọi thẳng `,c.jsx(n.code,{children:`provider.send()`}),` không lặp chuẩn hóa) hoặc callback `,c.jsx(n.code,{children:`CmsSmsSendListener`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra E.164 & bảo vệ Sender ID`}),` — chuẩn hóa số điện thoại người nhận sang chữ số E.164 và chặn `,c.jsx(n.code,{children:`CR`}),`/`,c.jsx(n.code,{children:`LF`}),`/`,c.jsx(n.code,{children:`NUL`}),` trong `,c.jsx(n.code,{children:`from`}),`/`,c.jsx(n.code,{children:`defaultFrom`}),` qua `,c.jsx(n.code,{children:`CmsSmsAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái kênh độc lập`}),` — giữ tham chiếu `,c.jsx(n.code,{children:`provider`}),` tĩnh riêng biệt, hoàn toàn tách khỏi `,c.jsx(n.code,{children:`CmsEmail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(n.h4,{id:`cmssmsisconfigured`,children:c.jsx(n.code,{children:`CmsSms.isConfigured`})}),`
`,c.jsx(n.p,{children:`Kiểm tra đã đăng ký SMS provider hoặc callback gửi hay chưa.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu đã cấu hình, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

if (CmsSms.isConfigured()) {
  console.log('SMS transport đã sẵn sàng')
}
`})}),`
`,c.jsx(n.h4,{id:`cmssmsreset`,children:c.jsx(n.code,{children:`CmsSms.reset`})}),`
`,c.jsx(n.p,{children:`Đặt lại provider/listener gửi SMS và người gửi mặc định về trạng thái không hoạt động.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

CmsSms.reset()
`})}),`
`,c.jsx(n.h4,{id:`cmssmsinit`,children:c.jsx(n.code,{children:`CmsSms.init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký trực tiếp instance SMS provider (chỉ chuẩn hóa một lần khi không truyền `,c.jsx(n.code,{children:`defaultFrom`}),`) hoặc callback gửi tùy chỉnh kèm Sender ID hoặc số điện thoại mặc định. Truyền `,c.jsx(n.code,{children:`undefined`}),` sẽ đưa kênh về trạng thái không hoạt động.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOrListener?: CmsNotificationProvider<CmsSmsMessage, CmsSmsNormalizedMessage> | CmsSmsSendListener`}),` — instance provider hoặc hàm callback gửi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultFrom?: string`}),` — Sender ID hoặc số điện thoại người gửi mặc định tùy chọn (bọc provider nếu truyền kèm để ghi đè `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`typeof CmsSms`}),` — tham chiếu lớp `,c.jsx(n.code,{children:`CmsSms`}),` để gọi nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms, initCmsApi } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h3,{id:`gửi-sms`,children:`Gửi SMS`}),`
`,c.jsx(n.h4,{id:`cmssmssend`,children:c.jsx(n.code,{children:`CmsSms.send`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra, chuẩn hóa và gửi SMS thông qua provider hoặc listener đã cấu hình. Trả về `,c.jsx(n.code,{children:`{ sent: false }`}),` an toàn khi chưa cấu hình.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: CmsSmsMessage`}),` — dữ liệu tin nhắn SMS cần gửi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsNotificationResult>`}),` — kết quả gửi chuẩn hóa (`,c.jsx(n.code,{children:`{ sent, id?, provider?, metadata? }`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSms } from '@dxtmisha/cms-api'

const result = await CmsSms.send({
  to: '+84 90 123 4567',
  text: 'Mã xác thực của bạn là 482910',
  group: 'auth:otp'
})
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmssmsmessage`,children:c.jsx(n.code,{children:`CmsSmsMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to: string | readonly string[]`}),` — số điện thoại hoặc danh sách số điện thoại người nhận.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`from?: string`}),` — số điện thoại hoặc Sender ID chữ-số tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`defaultFrom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — nội dung tin nhắn SMS bắt buộc không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm thông báo logic tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — metadata tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmsnormalizedmessage`,children:c.jsx(n.code,{children:`CmsSmsNormalizedMessage`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Cùng các trường như `,c.jsx(n.code,{children:`CmsSmsMessage`}),`, với `,c.jsx(n.code,{children:`to`}),` đã chuẩn hóa và loại trùng thành `,c.jsx(n.code,{children:`string[]`}),` chữ số E.164, `,c.jsx(n.code,{children:`group`}),` dạng `,c.jsx(n.code,{children:`string | undefined`}),` và `,c.jsx(n.code,{children:`metadata`}),` đã làm sạch.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmssmssendlistener`,children:c.jsx(n.code,{children:`CmsSmsSendListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult | boolean | void> | CmsNotificationResult | boolean | void`}),` — chữ ký callback gửi SMS đã chuẩn hóa.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};