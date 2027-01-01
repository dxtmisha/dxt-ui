import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/3. Figma/1. Hệ thống Messenger`}),`
`,c.jsx(t.h1,{id:`làm-việc-với-tin-nhắn-messenger`,children:`Làm việc với tin nhắn (Messenger)`}),`
`,c.jsxs(t.p,{children:[`Cơ chế gửi tin nhắn là mắt xích trung tâm trong kiến trúc của các plugin Figma. Vì "Phía Mã" (Sandbox) và "Phía Giao diện" (UI) chạy trong các môi trường biệt lập, nên bất kỳ tương tác nào giữa chúng đều yêu cầu sử dụng hệ thống `,c.jsx(t.code,{children:`postMessage`}),`.`]}),`
`,c.jsx(t.p,{children:`Thư viện đơn giản hóa quy trình này bằng cách cung cấp các messenger tiêu chuẩn hóa và định tuyến tự động.`}),`
`,c.jsx(t.h2,{id:`khởi-tạo-và-bảo-mật`,children:`Khởi tạo và Bảo mật`}),`
`,c.jsxs(t.p,{children:[`Các plugin Figma hoạt động trong môi trường có thể có nhiều plugin cùng hoạt động. Để ngăn chặn xung đột tin nhắn và đảm bảo UI của bạn chỉ xử lý dữ liệu từ plugin cụ thể của mình, thư viện sử dụng hệ thống `,c.jsx(t.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Cả `,c.jsx(t.strong,{children:`Backend`}),` và `,c.jsx(t.strong,{children:`Giao diện`}),` phải được khởi tạo với cùng một mã định danh duy nhất (thường là `,c.jsx(t.code,{children:`id`}),` từ `,c.jsx(t.code,{children:`manifest.json`}),` của bạn) trước khi sử dụng messenger.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Phải được gọi ở cả hai phía (Code và UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(t.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsxs(t.p,{children:[`Về phía mã, lớp `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` được sử dụng để đăng ký các sự kiện và gửi dữ liệu đến UI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaPluginMessenger } from '@dxtmisha/figma-code'
import manifest from '../manifest.json'

// 1. Khởi tạo định danh
FigmaPostCode.set(manifest.id)

// 2. Làm việc với messenger
const messenger = FigmaPluginMessenger.getInstance()

messenger.add('my-action', (data) => {
  console.log('Dữ liệu đã nhận:', data)
  messenger.post('my-action', { status: 'success' })
})
`})}),`
`,c.jsx(t.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsxs(t.p,{children:[`Trong giao diện, lớp gương `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` được sử dụng để tương tác với backend.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaUiMessenger } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// 1. Khởi tạo định danh (cùng ID với backend)
FigmaPostCode.set(manifest.id)

// 2. Làm việc với messenger
const messenger = FigmaUiMessenger.getInstance()

messenger.post('my-action', { payload: 'hello' })

messenger.add('my-action', (result) => {
  console.log('Kết quả:', result)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};