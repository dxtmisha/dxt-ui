import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/3. Figma/1. Hệ thống Messenger`}),`
`,c.jsx(n.h1,{id:`làm-việc-với-tin-nhắn-messenger`,children:`Làm việc với tin nhắn (Messenger)`}),`
`,c.jsxs(n.p,{children:[`Cơ chế gửi tin nhắn là mắt xích trung tâm trong kiến trúc của các plugin Figma. Vì "Phía Mã" (Sandbox) và "Phía Giao diện" (UI) chạy trong các môi trường biệt lập, nên bất kỳ tương tác nào giữa chúng đều yêu cầu sử dụng hệ thống `,c.jsx(n.code,{children:`postMessage`}),`.`]}),`
`,c.jsx(n.p,{children:`Thư viện đơn giản hóa quy trình này bằng cách cung cấp các messenger tiêu chuẩn hóa và định tuyến tự động.`}),`
`,c.jsx(n.h2,{id:`khởi-tạo-và-bảo-mật`,children:`Khởi tạo và Bảo mật`}),`
`,c.jsxs(n.p,{children:[`Các plugin Figma hoạt động trong môi trường có thể có nhiều plugin cùng hoạt động. Để ngăn chặn xung đột tin nhắn và đảm bảo UI của bạn chỉ xử lý dữ liệu từ plugin cụ thể của mình, thư viện sử dụng hệ thống `,c.jsx(n.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Cả `,c.jsx(n.strong,{children:`Backend`}),` và `,c.jsx(n.strong,{children:`Giao diện`}),` phải được khởi tạo với cùng một mã định danh duy nhất (thường là `,c.jsx(n.code,{children:`id`}),` từ `,c.jsx(n.code,{children:`manifest.json`}),` của bạn) trước khi sử dụng messenger.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Phải được gọi ở cả hai phía (Code và UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsxs(n.p,{children:[`Về phía mã, lớp `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` được sử dụng để đăng ký các sự kiện và gửi dữ liệu đến UI.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`,c.jsx(n.h2,{id:`giao-diện-ui--iframe`,children:`Giao diện (UI / Iframe)`}),`
`,c.jsxs(n.p,{children:[`Trong giao diện, lớp gương `,c.jsx(n.code,{children:`FigmaUiMessenger`}),` được sử dụng để tương tác với backend.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};