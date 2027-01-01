import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateClientApp - Khởi động ứng dụng Client`}),`
`,c.jsx(t.h1,{id:`uicreateclientapp`,children:c.jsx(t.code,{children:`uiCreateClientApp`})}),`
`,c.jsx(t.p,{children:`Hoàn tất việc khởi tạo và mount ứng dụng Vue vào DOM ở phía client. Nó kết nối các plugin chức năng, đợi router sẵn sàng để ngăn chặn sự không khớp khi hydrat hóa, và thực hiện các hành động bổ sung trước khi mount.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootContainer: string | T`}),` (mặc định `,c.jsx(t.code,{children:`'#app'`}),`) — Selector hoặc thành phần để mount.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router: Router`}),` — Thực thể Vue Router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppOptions`}),` — Các tùy chọn cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (app: App<T>) => Promise<void> | void`}),` — Hành động bổ sung trước khi mount.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu`,children:`Các kiểu`}),`
`,c.jsx(t.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — cấu hình cho API client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — cấu hình cho dịch vụ dịch thuật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — hậu tố sẽ được thêm vào tất cả các tiêu đề trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — cấu hình cho dịch vụ quản lý icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — thực thể Vue Router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — danh sách nguyên nhân lỗi cho trung tâm lỗi.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateClientApp } from '@dxtmisha/nitro-basic'

await uiCreateClientApp(app, '#app', router, options)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};