import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateClientApp - Khởi động ứng dụng Client`}),`
`,c.jsx(n.h1,{id:`uicreateclientapp`,children:c.jsx(n.code,{children:`uiCreateClientApp`})}),`
`,c.jsx(n.p,{children:`Hoàn tất việc khởi tạo và mount ứng dụng Vue vào DOM ở phía client. Nó kết nối các plugin chức năng, đợi router sẵn sàng để ngăn chặn sự không khớp khi hydrat hóa, và thực hiện các hành động bổ sung trước khi mount.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App<T>`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rootContainer: string | T`}),` (mặc định `,c.jsx(n.code,{children:`'#app'`}),`) — Selector hoặc thành phần để mount.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router: Router`}),` — Thực thể Vue Router.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppOptions`}),` — Các tùy chọn cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (app: App<T>) => Promise<void> | void`}),` — Hành động bổ sung trước khi mount.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu`,children:`Các kiểu`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — cấu hình cho API client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — cấu hình cho dịch vụ dịch thuật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — hậu tố sẽ được thêm vào tất cả các tiêu đề trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — cấu hình cho dịch vụ quản lý icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — thực thể Vue Router.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — danh sách nguyên nhân lỗi cho trung tâm lỗi.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateClientApp } from '@dxtmisha/nitro-basic'

await uiCreateClientApp(app, '#app', router, options)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};