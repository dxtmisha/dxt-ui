import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateApp - Tạo ứng dụng Vue`}),`
`,c.jsx(t.h1,{id:`uicreateapp`,children:c.jsx(t.code,{children:`uiCreateApp`})}),`
`,c.jsx(t.p,{children:`Tạo một thực thể ứng dụng Vue SSR từ một thành phần gốc và khởi tạo các plugin cốt lõi, bao gồm cả router. Nếu một router có sẵn không được truyền vào trong các tùy chọn, hàm có thể tự động tạo một router dựa trên các tuyến đường được cung cấp.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appComponent: A`}),` — Thành phần gốc của ứng dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppOptions`}),` — Các tùy chọn cấu hình ứng dụng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
Một đối tượng chứa thực thể `,c.jsx(t.code,{children:`app`}),`, `,c.jsx(t.code,{children:`router`}),`, và `,c.jsx(t.code,{children:`options`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-kiểu`,children:`Các kiểu`}),`
`,c.jsx(t.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appRouter?: object`}),` — Cấu hình router:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`routes: RouteRecordRaw[]`}),` — danh sách các bản ghi tuyến đường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: RouterOptions`}),` — các tùy chọn tạo router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base?: string`}),` — đường dẫn cơ sở cho router.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — cấu hình cho API client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — cấu hình cho dịch vụ dịch thuật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — hậu tố sẽ được thêm vào tất cả các tiêu đề trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — cấu hình cho dịch vụ quản lý icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — thực thể Vue Router (nếu đã được tạo).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — danh sách nguyên nhân lỗi cho trung tâm lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — các plugin Vue bổ sung được đăng ký qua `,c.jsx(t.code,{children:`app.use(...)`}),` (`,c.jsx(t.code,{children:`Plugin`}),` trực tiếp hoặc đối tượng `,c.jsx(t.code,{children:`{ plugin, options }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`teleportBody?: string`}),` — bộ chọn vùng chứa cho teleport (mặc định `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — hàm callback tùy chọn được gọi sau khi thiết lập router, plugin và `,c.jsx(t.code,{children:`teleportBody`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
import App from './App.vue'

const { app, router } = uiCreateApp(App, {
  appRouter: {
    routes: [
      { path: '/', component: () => import('./Home.vue') }
    ]
  },
  plugins: [
    { plugin: myPlugin, options: { enabled: true } }
  ]
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};