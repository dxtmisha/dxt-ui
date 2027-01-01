import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms/Functions/dxtCmsPlugin - Plugin Vue cho CMS`}),`
`,c.jsx(n.h1,{id:`dxtcmsplugin`,children:c.jsx(n.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtCmsPlugin`}),` là một plugin Vue 3 giúp khởi tạo `,c.jsx(n.code,{children:`@dxtmisha/cms`}),` thông qua `,c.jsx(n.code,{children:`initCms`}),`. Plugin đăng ký các component UI mặc định của CMS, biểu tượng logic, từ điển dịch 16 ngôn ngữ, đường dẫn API và cấu hình toàn cục trong `,c.jsx(n.code,{children:`GlobalServer`}),` trước khi gắn kết ứng dụng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Các tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Đối tượng cấu hình khởi tạo CMS tùy chọn (mặc định là `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — Đối tượng plugin Vue 3 tương thích với `,c.jsx(n.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(n.p,{children:[`Đăng ký plugin trong `,c.jsx(n.code,{children:`main.ts`}),` trước khi gắn kết ứng dụng:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { CmsGlobalKey, dxtCmsPlugin } from '@dxtmisha/cms'
import App from './App.vue'

const app = createApp(App)

app.use(dxtCmsPlugin, {
  apiBasePath: '/api/cms',
  global: {
    [CmsGlobalKey.title]: 'Bảng quản trị',
    [CmsGlobalKey.passwordResetSms]: true
  }
})

app.mount('#app')
`})}),`
`,c.jsx(n.h2,{id:`luồng-khởi-tạo`,children:`Luồng khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khi được cài đặt, `,c.jsx(n.code,{children:`dxtCmsPlugin`}),` gọi `,c.jsx(n.code,{children:`initCms(options)`}),` và thực hiện các bước sau theo thứ tự:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Component (`,c.jsx(n.code,{children:`initCmsComponents`}),`)`]}),` — Đăng ký `,c.jsx(n.code,{children:`cmsComponentList`}),` vào `,c.jsx(n.code,{children:`ComponentStorage`}),`, sau đó áp dụng các ghi đè tùy chọn từ `,c.jsx(n.code,{children:`options.components`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Biểu tượng (`,c.jsx(n.code,{children:`initCmsIcons`}),`)`]}),` — Đăng ký các biểu tượng logic mặc định vào `,c.jsx(n.code,{children:`CmsIcon`}),`, sau đó áp dụng `,c.jsx(n.code,{children:`options.icons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bản dịch (`,c.jsx(n.code,{children:`initCmsTranslate`}),`)`]}),` — Đăng ký bộ nạp bản dịch lười cho 16 ngôn ngữ cùng từ điển tiếng Anh đồng bộ mặc định, sau đó áp dụng `,c.jsx(n.code,{children:`options.translateFiles`}),` và `,c.jsx(n.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đường dẫn API (`,c.jsx(n.code,{children:`initCmsApiPath`}),`)`]}),` — Áp dụng các ghi đè `,c.jsx(n.code,{children:`options.apiBasePath`}),` và `,c.jsx(n.code,{children:`options.apiPathList`}),` vào `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cấu hình toàn cục (`,c.jsx(n.code,{children:`initCmsGlobal`}),`)`]}),` — Lưu các giá trị đã hợp nhất từ `,c.jsx(n.code,{children:`CMS_GLOBAL_DEFAULTS`}),` và `,c.jsx(n.code,{children:`options.global`}),` vào `,c.jsx(n.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsinitoptions`,children:c.jsx(n.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiBasePath?: string`}),` — Ghi đè tiền tố đường dẫn cơ sở cho CMS API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Ghi đè ánh xạ mã endpoint sang URL cho `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — Các component UI tùy chỉnh được đăng ký sau `,c.jsx(n.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: Readonly<CmsIconList>`}),` — Ghi đè biểu tượng logic tùy chỉnh áp dụng cho `,c.jsx(n.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — Bộ nạp tệp dịch lười bổ sung được đăng ký sau `,c.jsx(n.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Từ điển dịch đồng bộ bổ sung theo ngôn ngữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`global?: CmsGlobalOptions`}),` — Cấu hình toàn cục cấp tiến trình lưu trong `,c.jsx(n.code,{children:`GlobalServer`}),` (khóa theo `,c.jsx(n.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};