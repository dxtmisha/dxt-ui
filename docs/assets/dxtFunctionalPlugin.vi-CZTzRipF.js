import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/dxtFunctionalPlugin - Khởi tạo thống nhất`}),`
`,c.jsx(t.h1,{id:`dxtfunctionalplugin`,children:c.jsx(t.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` là một plugin cho Vue 3 được thiết kế để tập trung hóa cấu hình và khởi tạo cho tất cả các dịch vụ tính năng (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) trong ứng dụng của bạn. Nó đảm bảo các đối tượng đơn lẻ (singleton) được thiết lập đúng cách trước khi gắn kết (mount) ứng dụng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — Thực thể ứng dụng Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: FunctionalPluginOptions`}),` — Đối tượng cấu hình cho các dịch vụ tính năng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — Một đối tượng plugin Vue tích hợp logic tính năng cốt lõi vào ứng dụng.`]}),`
`,c.jsx(t.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(t.p,{children:[`Thêm plugin vào ứng dụng Vue của bạn trong `,c.jsx(t.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(dxtFunctionalPlugin, {
  api: { urlRoot: 'https://api.example.com' },
  metaSuffix: ' | Ứng dụng của tôi',
  router
})

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`luồng-khởi-tạo`,children:`Luồng khởi tạo`}),`
`,c.jsx(t.p,{children:`Khi plugin được cài đặt, nó thực hiện các bước sau theo thứ tự:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Api`}),`: Gọi `,c.jsx(t.code,{children:`Api.setConfig()`}),` với `,c.jsx(t.code,{children:`ApiConfig`}),` được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Translate`}),`: Gọi `,c.jsx(t.code,{children:`Translate.setConfig()`}),` với `,c.jsx(t.code,{children:`TranslateConfig`}),` được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Geo`}),`: Cấu hình vị trí địa lý hoặc ngôn ngữ mặc định thông qua `,c.jsx(t.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Icons`}),`: Gọi `,c.jsx(t.code,{children:`Icons.setConfig()`}),` với `,c.jsx(t.code,{children:`IconsConfig`}),` và `,c.jsx(t.code,{children:`MediaSocial.addIcons()`}),` với `,c.jsx(t.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Meta`}),`: Cấu hình hậu tố cho tiêu đề thông qua `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Router`}),`: Đăng ký router vào `,c.jsx(t.code,{children:`RouterItemRef`}),`, giúp có thể truy cập toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ErrorCenter`}),`: Cấu hình nguyên nhân lỗi (`,c.jsx(t.code,{children:`ErrorCenter.addList()`}),`), trình xử lý lỗi (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList()`}),`) và hàm gọi lại khi xảy ra lỗi (`,c.jsx(t.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ComponentStorage`}),`: Đăng ký danh sách các component Vue kèm thuộc tính mặc định thông qua `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`executeUseGlobalInit`}),`: Kích hoạt quá trình khởi tạo hàng loạt cho tất cả các đối tượng đơn lẻ được định nghĩa thông qua `,c.jsx(t.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.p,{children:`Plugin sử dụng các giao diện (interface) sau để cấu hình:`}),`
`,c.jsx(t.h3,{id:`functionalpluginoptions`,children:c.jsx(t.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — Cấu hình cho phiên bản `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — Cấu hình cho dịch vụ dịch thuật `,c.jsx(t.code,{children:`Translate`}),` toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string | (() => string)`}),` — Mã vị trí địa lý hoặc ngôn ngữ mặc định cho `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — Cấu hình cho cơ sở dữ liệu biểu tượng `,c.jsx(t.code,{children:`Icons`}),` toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`iconsSocial?: InputSocialIcons`}),` — Cấu hình biểu tượng mạng xã hội cho `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — Chuỗi hậu tố sẽ được thêm vào tất cả tiêu đề trang được thiết lập thông qua `,c.jsx(t.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — Thực thể Vue Router. Nếu bỏ qua, plugin sẽ cố gắng lấy nó từ `,c.jsx(t.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Danh sách các nguyên nhân lỗi định trước cho `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — Danh sách các trình xử lý lỗi cho `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Danh sách các hàm gọi lại khi xảy ra lỗi cho `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — Danh sách các component Vue cần đăng ký vào kho lưu trữ `,c.jsx(t.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:c.jsx(t.code,{children:`ApiConfig`})}),`
`,c.jsx(t.p,{children:`Giao diện cấu hình cho dịch vụ API:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — URL cơ sở cho các yêu cầu API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề mặc định cho tất cả yêu cầu API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: Record<string, any>`}),` — Dữ liệu yêu cầu mặc định được gửi kèm theo mỗi yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Hook được gọi trước mỗi yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Hook được gọi sau mỗi yêu cầu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translateconfig`,children:c.jsx(t.code,{children:`TranslateConfig`})}),`
`,c.jsx(t.p,{children:`Giao diện cấu hình cho dịch vụ dịch thuật:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — URL đến script chứa dữ liệu dịch thuật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName?: string`}),` — Tên khóa trong bộ nhớ cục bộ hoặc trạng thái cho bản dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readApi?: boolean`}),` — Cờ đọc các bản dịch từ API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`iconsconfig`,children:c.jsx(t.code,{children:`IconsConfig`})}),`
`,c.jsx(t.p,{children:`Giao diện cấu hình cho cơ sở dữ liệu biểu tượng:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — URL cơ sở để lấy các tài nguyên biểu tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: Record<string, IconsItem>`}),` — Đối tượng ánh xạ tên biểu tượng với nội dung SVG hoặc bộ nạp của chúng.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};