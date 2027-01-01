import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/uiCreateApp - Tạo ứng dụng Vue`}),`
`,c.jsx(n.h1,{id:`uicreateapp`,children:c.jsx(n.code,{children:`uiCreateApp`})}),`
`,c.jsx(n.p,{children:`Tạo một thực thể ứng dụng Vue SSR từ một thành phần gốc và khởi tạo các plugin cốt lõi, bao gồm cả router. Nếu một router có sẵn không được truyền vào trong các tùy chọn, hàm có thể tự động tạo một router dựa trên các tuyến đường được cung cấp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appComponent: A`}),` — Thành phần gốc của ứng dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppOptions`}),` — Các tùy chọn cấu hình ứng dụng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
Một đối tượng chứa thực thể `,c.jsx(n.code,{children:`app`}),`, `,c.jsx(n.code,{children:`router`}),`, và `,c.jsx(n.code,{children:`options`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-kiểu`,children:`Các kiểu`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appRouter?: object`}),` — Cấu hình router:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`routes: RouteRecordRaw[]`}),` — danh sách các bản ghi tuyến đường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: RouterOptions`}),` — các tùy chọn tạo router.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base?: string`}),` — đường dẫn cơ sở cho router.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — cấu hình cho API client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — cấu hình cho dịch vụ dịch thuật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — hậu tố sẽ được thêm vào tất cả các tiêu đề trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — cấu hình cho dịch vụ quản lý icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — thực thể Vue Router (nếu đã được tạo).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — danh sách nguyên nhân lỗi cho trung tâm lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — các plugin Vue bổ sung được đăng ký qua `,c.jsx(n.code,{children:`app.use(...)`}),` (`,c.jsx(n.code,{children:`Plugin`}),` trực tiếp hoặc đối tượng `,c.jsx(n.code,{children:`{ plugin, options }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`teleportBody?: string`}),` — bộ chọn vùng chứa cho teleport (mặc định `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — hàm callback tùy chọn được gọi sau khi thiết lập router, plugin và `,c.jsx(n.code,{children:`teleportBody`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ sử dụng:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};