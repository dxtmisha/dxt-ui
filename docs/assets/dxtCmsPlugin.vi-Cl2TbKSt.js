import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms/Functions/dxtCmsPlugin - Plugin Vue cho CMS`}),`
`,c.jsx(t.h1,{id:`dxtcmsplugin`,children:c.jsx(t.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtCmsPlugin`}),` là một plugin Vue 3 giúp khởi tạo `,c.jsx(t.code,{children:`@dxtmisha/cms`}),` thông qua `,c.jsx(t.code,{children:`initCms`}),`. Plugin đăng ký các component UI mặc định của CMS, biểu tượng logic, từ điển dịch 16 ngôn ngữ, đường dẫn API và cấu hình toàn cục trong `,c.jsx(t.code,{children:`GlobalServer`}),` trước khi gắn kết ứng dụng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsInitOptions`}),` — Đối tượng cấu hình khởi tạo CMS tùy chọn (mặc định là `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — Đối tượng plugin Vue 3 tương thích với `,c.jsx(t.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(t.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(t.p,{children:[`Đăng ký plugin trong `,c.jsx(t.code,{children:`main.ts`}),` trước khi gắn kết ứng dụng:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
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
`,c.jsx(t.h2,{id:`luồng-khởi-tạo`,children:`Luồng khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khi được cài đặt, `,c.jsx(t.code,{children:`dxtCmsPlugin`}),` gọi `,c.jsx(t.code,{children:`initCms(options)`}),` và thực hiện các bước sau theo thứ tự:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Component (`,c.jsx(t.code,{children:`initCmsComponents`}),`)`]}),` — Đăng ký `,c.jsx(t.code,{children:`cmsComponentList`}),` vào `,c.jsx(t.code,{children:`ComponentStorage`}),`, sau đó áp dụng các ghi đè tùy chọn từ `,c.jsx(t.code,{children:`options.components`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Biểu tượng (`,c.jsx(t.code,{children:`initCmsIcons`}),`)`]}),` — Đăng ký các biểu tượng logic mặc định vào `,c.jsx(t.code,{children:`CmsIcon`}),`, sau đó áp dụng `,c.jsx(t.code,{children:`options.icons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bản dịch (`,c.jsx(t.code,{children:`initCmsTranslate`}),`)`]}),` — Đăng ký bộ nạp bản dịch lười cho 16 ngôn ngữ cùng từ điển tiếng Anh đồng bộ mặc định, sau đó áp dụng `,c.jsx(t.code,{children:`options.translateFiles`}),` và `,c.jsx(t.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đường dẫn API (`,c.jsx(t.code,{children:`initCmsApiPath`}),`)`]}),` — Áp dụng các ghi đè `,c.jsx(t.code,{children:`options.apiBasePath`}),` và `,c.jsx(t.code,{children:`options.apiPathList`}),` vào `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Cấu hình toàn cục (`,c.jsx(t.code,{children:`initCmsGlobal`}),`)`]}),` — Lưu các giá trị đã hợp nhất từ `,c.jsx(t.code,{children:`CMS_GLOBAL_DEFAULTS`}),` và `,c.jsx(t.code,{children:`options.global`}),` vào `,c.jsx(t.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsinitoptions`,children:c.jsx(t.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiBasePath?: string`}),` — Ghi đè tiền tố đường dẫn cơ sở cho CMS API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Ghi đè ánh xạ mã endpoint sang URL cho `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — Các component UI tùy chỉnh được đăng ký sau `,c.jsx(t.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: Readonly<CmsIconList>`}),` — Ghi đè biểu tượng logic tùy chỉnh áp dụng cho `,c.jsx(t.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — Bộ nạp tệp dịch lười bổ sung được đăng ký sau `,c.jsx(t.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Từ điển dịch đồng bộ bổ sung theo ngôn ngữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: CmsGlobalOptions`}),` — Cấu hình toàn cục cấp tiến trình lưu trong `,c.jsx(t.code,{children:`GlobalServer`}),` (khóa theo `,c.jsx(t.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};